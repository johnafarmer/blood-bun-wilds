// The tongue: draws every compiled shader with WebGPU and with WebGL2, in one page, and says how far the two pictures lie apart.
// It builds everything from the flat description, the way the drawing layer does, and never reads a shader's text.
// With `ONLY_READ` it stops once both have built it.
const onlyReads = typeof ONLY_READ !== 'undefined';
const SIDE = 64, SMOOTH = 0, RAW = 1, DEPTH = 2, COMPARE = 3, WHOLE = 4, FLAT = 0, LAYERS = 1, CUBE = 2, VOLUME = 3;
const bytes = (hex) => new Uint8Array(hex.match(/../g).map((b) => parseInt(b, 16)));
const floats = [0, 'r8unorm', 'rg8unorm', 'rgba8unorm', 'rgba8unorm'];
const deep = (t) => t.sample === DEPTH || t.sample === COMPARE;

// Texels anybody can work out again: soft slopes, a different one for each layer.
function texels(t, layer) {
  const n = 8, out = [];
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    const u = x / n, v = y / n;
    if (deep(t)) out.push(Math.round((0.3 + 0.5 * u + 0.1 * layer) * 65535 * (1 - v * 0.4)));
    else {
      const c = [0.2 + 0.6 * u, 0.9 - 0.7 * v, 0.5 + 0.1 * layer, 0.25 + 0.7 * ((x + y) % 8) / 8];
      out.push(...(t.sample === RAW ? c : c.map((k) => Math.round(k * 255))));
    }
  }
  return new (deep(t) ? Uint16Array : t.sample === RAW ? Float32Array : Uint8Array)(out);
}
const layersOf = (t) => (t.shape === FLAT ? 1 : t.shape === CUBE ? 6 : 4);

// Two instances of a square that hangs over one edge, so a picture that is upside down can never look right.
function corners(s) {
  const at = [[-0.7, -0.9], [0.8, -0.6], [-0.5, 0.6], [-0.5, 0.6], [0.8, -0.6], [0.6, 1.2]], all = [];
  for (const [x, y] of at) for (const lane of s.inputs) for (let k = 0; k < lane.width; k++) {
    all.push(lane.kind ? 0 : [x, y, 0.4 + 0.2 * x, 1][k]);
  }
  const data = new DataView(new ArrayBuffer(all.length * 4));
  all.forEach((value, i) => data.setFloat32(i * 4, value, true));
  return data.buffer;
}

async function gpu(device, s) {
  device.pushErrorScope('validation');
  const module = device.createShaderModule({ code: s.wgsl });
  const said = (await module.getCompilationInfo()).messages.filter((m) => m.type === 'error');
  if (said.length) { await device.popErrorScope(); throw new Error(said.map((m) => `${m.lineNum}:${m.linePos} ${m.message.split('\n')[0]}`).join('; ')); }
  const layouts = [0, 1, 2].map(() => []), entries = [0, 1, 2].map(() => []), visibility = GPUShaderStage.VERTEX | GPUShaderStage.FRAGMENT;
  for (const b of s.blocks) {
    // Too small a promise is refused, so this also proves the size.
    layouts[b.group].push({ binding: b.binding, visibility, buffer: { minBindingSize: b.size } });
    const buffer = device.createBuffer({ size: b.size, usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST });
    device.queue.writeBuffer(buffer, 0, bytes(b.bytes));
    entries[b.group].push({ binding: b.binding, resource: { buffer } });
  }
  for (const t of s.textures) {
    const viewDimension = ['2d', '2d-array', 'cube', '3d'][t.shape], sampleType = ['float', 'unfilterable-float', 'depth', 'depth', 'uint'][t.sample];
    layouts[t.group].push({ binding: t.binding, visibility, texture: { sampleType, viewDimension } });
    const format = deep(t) ? 'depth16unorm' : t.sample === RAW ? 'rgba32float' : t.sample === WHOLE ? 'rgba8uint' : 'rgba8unorm';
    const image = device.createTexture({ size: [8, 8, layersOf(t)], format, dimension: t.shape === VOLUME ? '3d' : '2d', usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST });
    for (let z = 0; z < layersOf(t); z++) {
      const data = texels(t, z);
      device.queue.writeTexture({ texture: image, origin: [0, 0, z] }, data, { bytesPerRow: data.byteLength / 8, rowsPerImage: 8 }, [8, 8, 1]);
    }
    entries[t.group].push({ binding: t.binding, resource: image.createView({ dimension: viewDimension }) });
    if (t.sampler === null) continue;
    layouts[t.group].push({ binding: t.sampler, visibility, sampler: { type: t.sample === COMPARE ? 'comparison' : t.sample === DEPTH ? 'non-filtering' : 'filtering' } });
    const filter = t.sample === DEPTH ? 'nearest' : 'linear', wrap = 'repeat';
    const sampler = device.createSampler({ magFilter: filter, minFilter: filter, addressModeU: wrap, addressModeV: wrap, addressModeW: wrap, ...(t.sample === COMPARE && { compare: 'less-equal' }) });
    entries[t.group].push({ binding: t.sampler, resource: sampler });
  }
  const groups = layouts.map((e) => device.createBindGroupLayout({ entries: e }));
  let stride = 0;
  const attributes = s.inputs.map((l) => ({ shaderLocation: l.location, offset: (stride += l.width * 4) - l.width * 4, format: ['float32', 'sint32', 'uint32'][l.kind] + (l.width > 1 ? `x${l.width}` : '') }));
  const formats = s.outputs.map((l) => (l.kind ? 'rgba8uint' : floats[l.width]));
  const pipeline = device.createRenderPipeline({
    layout: device.createPipelineLayout({ bindGroupLayouts: groups }),
    vertex: { module, entryPoint: 'vs', buffers: stride ? [{ arrayStride: stride, attributes }] : [] },
    ...((s.outputs.length || s.cuts) && { fragment: { module, entryPoint: 'fs', targets: formats.map((format) => ({ format })) } }),
    primitive: { frontFace: 'ccw' }, depthStencil: { format: 'depth16unorm', depthWriteEnabled: true, depthCompare: 'less-equal' },
  });
  if (onlyReads) {
    const wrong = await device.popErrorScope();
    if (wrong) throw new Error(wrong.message.split('\n')[0]);
    return [];
  }
  const usage = GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.COPY_SRC, size = [SIDE, SIDE];
  const targets = formats.map((format) => device.createTexture({ size, format, usage })), depth = device.createTexture({ size, format: 'depth16unorm', usage });
  const encoder = device.createCommandEncoder();
  const pass = encoder.beginRenderPass({
    colorAttachments: targets.map((t) => ({ view: t.createView(), loadOp: 'clear', storeOp: 'store', clearValue: [0, 0, 0, 0] })),
    depthStencilAttachment: { view: depth.createView(), depthLoadOp: 'clear', depthStoreOp: 'store', depthClearValue: 1 },
  });
  pass.setPipeline(pipeline);
  groups.forEach((layout, g) => pass.setBindGroup(g, device.createBindGroup({ layout, entries: entries[g] })));
  if (stride) {
    const data = corners(s), buffer = device.createBuffer({ size: data.byteLength, usage: GPUBufferUsage.VERTEX | GPUBufferUsage.COPY_DST });
    device.queue.writeBuffer(buffer, 0, data);
    pass.setVertexBuffer(0, buffer);
  }
  pass.draw(stride ? 6 : 3, 2);
  pass.end();
  const reads = [...targets, depth].map((texture) => {
    const buffer = device.createBuffer({ size: 256 * SIDE, usage: GPUBufferUsage.COPY_DST | GPUBufferUsage.MAP_READ });
    encoder.copyTextureToBuffer({ texture }, { buffer, bytesPerRow: 256 }, size);
    return buffer;
  });
  device.queue.submit([encoder.finish()]);
  const wrong = await device.popErrorScope();
  if (wrong) throw new Error(wrong.message.split('\n')[0]);
  const out = [];
  for (const [i, buffer] of reads.entries()) {
    await buffer.mapAsync(GPUMapMode.READ);
    const raw = new Uint8Array(buffer.getMappedRange()), wide = i < formats.length ? (s.outputs[i].kind ? 4 : { r8unorm: 1, rg8unorm: 2, rgba8unorm: 4 }[formats[i]]) : 2, plane = [];
    for (let y = 0; y < SIDE; y++) for (let x = 0; x < SIDE * wide; x++) plane.push(raw[y * 256 + x]);
    out.push({ wide, plane });
  }
  return out;
}

function gl2(gl, s) {
  const program = gl.createProgram();
  for (const [kind, text] of [[gl.VERTEX_SHADER, s.vert], [gl.FRAGMENT_SHADER, s.frag]]) {
    const shader = gl.createShader(kind);
    gl.shaderSource(shader, text);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(shader).trim());
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(program).trim());
  if (onlyReads) { gl.deleteProgram(program); return []; }
  gl.useProgram(program);
  s.blocks.forEach((b, i) => {
    const at = gl.getUniformBlockIndex(program, b.name);
    if (at === gl.INVALID_INDEX) return;
    const size = gl.getActiveUniformBlockParameter(program, at, gl.UNIFORM_BLOCK_DATA_SIZE);
    if (Math.ceil(size / 16) * 16 !== b.size) throw new Error(`block ${b.name} takes ${size} bytes here and ${b.size} in the description`);
    gl.uniformBlockBinding(program, at, i);
    gl.bindBuffer(gl.UNIFORM_BUFFER, gl.createBuffer());
    gl.bufferData(gl.UNIFORM_BUFFER, bytes(b.bytes), gl.STATIC_DRAW);
    gl.bindBufferBase(gl.UNIFORM_BUFFER, i, gl.getParameter(gl.UNIFORM_BUFFER_BINDING));
  });
  s.textures.forEach((t, i) => {
    const kind = [gl.TEXTURE_2D, gl.TEXTURE_2D_ARRAY, gl.TEXTURE_CUBE_MAP, gl.TEXTURE_3D][t.shape];
    gl.activeTexture(gl.TEXTURE0 + i);
    gl.bindTexture(kind, gl.createTexture());
    const [inner, format, type] = deep(t) ? [gl.DEPTH_COMPONENT16, gl.DEPTH_COMPONENT, gl.UNSIGNED_SHORT]
      : t.sample === RAW ? [gl.RGBA32F, gl.RGBA, gl.FLOAT] : t.sample === WHOLE ? [gl.RGBA8UI, gl.RGBA_INTEGER, gl.UNSIGNED_BYTE] : [gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE];
    if (t.shape === LAYERS || t.shape === VOLUME) gl.texStorage3D(kind, 1, inner, 8, 8, layersOf(t));
    else gl.texStorage2D(kind, 1, inner, 8, 8);
    for (let z = 0; z < layersOf(t); z++) {
      if (t.shape === LAYERS || t.shape === VOLUME) gl.texSubImage3D(kind, 0, 0, 0, z, 8, 8, 1, format, type, texels(t, z));
      else gl.texSubImage2D(t.shape === CUBE ? gl.TEXTURE_CUBE_MAP_POSITIVE_X + z : kind, 0, 0, 0, 8, 8, format, type, texels(t, z));
    }
    const filter = t.sample === SMOOTH || t.sample === COMPARE ? gl.LINEAR : gl.NEAREST;
    gl.texParameteri(kind, gl.TEXTURE_MIN_FILTER, filter);
    gl.texParameteri(kind, gl.TEXTURE_MAG_FILTER, filter);
    if (t.sample === COMPARE) gl.texParameteri(kind, gl.TEXTURE_COMPARE_MODE, gl.COMPARE_REF_TO_TEXTURE);
    gl.uniform1i(gl.getUniformLocation(program, t.name), i);
  });
  gl.bindFramebuffer(gl.FRAMEBUFFER, gl.createFramebuffer());
  const depth = gl.createTexture();
  gl.activeTexture(gl.TEXTURE0 + s.textures.length);
  gl.bindTexture(gl.TEXTURE_2D, depth);
  gl.texStorage2D(gl.TEXTURE_2D, 1, gl.DEPTH_COMPONENT16, SIDE, SIDE);
  gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, depth, 0);
  s.outputs.forEach((l, i) => {
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    gl.texStorage2D(gl.TEXTURE_2D, 1, l.kind ? gl.RGBA8UI : [0, gl.R8, gl.RG8, gl.RGBA8, gl.RGBA8][l.width], SIDE, SIDE);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0 + i, gl.TEXTURE_2D, gl.getParameter(gl.TEXTURE_BINDING_2D), 0);
  });
  gl.drawBuffers(s.outputs.length ? s.outputs.map((_, i) => gl.COLOR_ATTACHMENT0 + i) : [gl.NONE]);
  gl.bindVertexArray(gl.createVertexArray());
  let stride = 0, at = 0;
  for (const l of s.inputs) stride += l.width * 4;
  if (stride) {
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, corners(s), gl.STATIC_DRAW);
  }
  for (const l of s.inputs) {
    gl.enableVertexAttribArray(l.location);
    if (l.kind) gl.vertexAttribIPointer(l.location, l.width, [0, gl.INT, gl.UNSIGNED_INT][l.kind], stride, at);
    else gl.vertexAttribPointer(l.location, l.width, gl.FLOAT, false, stride, at);
    at += l.width * 4;
  }
  gl.viewport(0, 0, SIDE, SIDE);
  gl.enable(gl.DEPTH_TEST);
  gl.depthFunc(gl.LEQUAL);
  // The picture is upside down in here, and so a front turns the other way around. What is meant for the canvas is not.
  gl.frontFace(s.canvas ? gl.CCW : gl.CW);
  s.outputs.forEach((l, i) => (l.kind ? gl.clearBufferuiv(gl.COLOR, i, [0, 0, 0, 0]) : gl.clearBufferfv(gl.COLOR, i, [0, 0, 0, 0])));
  gl.clearBufferfv(gl.DEPTH, 0, [1]);
  gl.drawArraysInstanced(gl.TRIANGLES, 0, stride ? 6 : 3, 2);
  const out = s.outputs.map((l, i) => {
    const wide = l.kind ? 4 : [0, 1, 2, 4, 4][l.width], all = new Uint8Array(SIDE * SIDE * 4);
    gl.readBuffer(gl.COLOR_ATTACHMENT0 + i);
    if (l.kind) {
      const big = new Uint32Array(all.length);
      gl.readPixels(0, 0, SIDE, SIDE, gl.RGBA_INTEGER, gl.UNSIGNED_INT, big);
      all.set(big);
    } else gl.readPixels(0, 0, SIDE, SIDE, gl.RGBA, gl.UNSIGNED_BYTE, all);
    const plane = [...all].filter((_, k) => k % 4 < wide), row = SIDE * wide;
    // A canvas shows its last row at the top.
    return { wide, plane: s.canvas ? plane.map((_, k) => plane[plane.length - row - (k - (k % row)) + (k % row)]) : plane };
  });
  const wrong = gl.getError();
  if (wrong) throw new Error(`error ${wrong}`);
  return out;
}

async function taste() {
  const lines = [], adapter = await navigator.gpu?.requestAdapter({ powerPreference: 'high-performance' });
  const canvas = document.createElement('canvas'), gl = canvas.getContext('webgl2');
  if (!adapter || !gl) return `none No ${adapter ? 'WebGL2' : 'WebGPU'} in this browser.`;
  const device = await adapter.requestDevice(), info = gl.getExtension('WEBGL_debug_renderer_info');
  lines.push(`card ${adapter.info.vendor} ${adapter.info.architecture} ${adapter.info.description} | ${gl.getParameter(info ? info.UNMASKED_RENDERER_WEBGL : gl.RENDERER)}`);
  for (const s of STAINS) {
    let one, two, trouble = '';
    try { one = await gpu(device, s); } catch (e) { trouble += ` WebGPU: ${e.message}`; }
    try { two = gl2(gl, s); } catch (e) { trouble += ` WebGL2: ${e.message}`; }
    if (trouble) { lines.push(`bad ${s.name}${trouble.replace(/\s+/g, ' ')}`); continue; }
    if (!two.length) { lines.push(`good ${s.name} 0 0 depth`); continue; }
    let most = 0, off = 0;
    const seen = new Set();
    two.forEach(({ wide, plane }, i) => {
      for (let k = 0; k < plane.length; k += wide) {
        let gap = 0;
        for (let c = 0; c < wide; c++) gap = Math.max(gap, Math.abs(plane[k + c] - one[i].plane[k + c]));
        most = Math.max(most, gap);
        if (gap > 2) off++;
        if (!i) seen.add(plane.slice(k, k + wide).join());
      }
    });
    lines.push(`good ${s.name} ${most} ${off} ${seen.size}`);
    // Answers for the Blood twins to be held against.
    if (s.name === 'agree') for (const [who, planes] of [['WebGPU', one], ['WebGL2', two]]) {
      lines.push(`grid ${who} ${s.outputs.map((_, i) => planes[i].plane.map((b) => b.toString(16).padStart(2, '0')).join('')).join(' ')}`);
    }
  }
  return lines.join('\n');
}
// A browser asked for the finished page takes it when it has loaded, and it has not while a frame in it is still being written.
const door = document.body.appendChild(document.createElement('iframe')).contentDocument;
door.open();
taste().catch((e) => `none ${e.message}`).then((text) => {
  document.querySelector('pre').textContent = `BEGIN\n${text}\nEND`;
  door.close();
});
