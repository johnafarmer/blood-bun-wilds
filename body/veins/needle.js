// Just the needle. Blood does all the thinking on the other side.
// This file opens the module, lends it memory, and passes calls
// through to the browser without reading the label.

// The tray holds whatever Blood asks for. Slots 0..3 have permanent labels.
const tray = [null, globalThis, null, null];
// The next free slot. Two pictures may lie on the tray at once, each in a stretch of its own.
let top = tray.length;
const decoder = new TextDecoder();
let heart, state, bytes, words, busy = false;

function refresh() {
  const buffer = heart.memory.buffer;
  if (bytes?.buffer === buffer) return;
  tray[3] = bytes = new Uint8Array(buffer);
  words = new Float64Array(buffer);
}

function deliver(code, value) {
  // A browser call can itself fire an event. Never lend the same blood twice.
  if (busy) return queueMicrotask(deliver.bind(null, code, value));
  busy = true;
  tray[2] = value;
  try {
    heart.heart_event(state, code, typeof value === 'number' ? value : 0);
  } finally {
    tray[2] = null;
    busy = false;
  }
}

const hold = value => value == null ? 0 : (tray[top] = value, top++);
const tag = -(2 ** 52);
const unpack = x => x <= tag ? tray[tag - x] : x;
const lists = [];
function read(i, n) {
  const args = lists[n] ??= new Array(n);
  for (let j = 0; j < n; j++) args[j] = unpack(words[i + j]);
  return args;
}

const env = {
  vein_number: id => Number(tray[id]),
  vein_address: ptr => ptr,
  vein_mark: () => top,
  vein_drain: first => { tray.fill(null, first, top); top = first; lists.length = 0; },
  vein_seek: to => { while (tray.length < to) tray.push(null); top = to; },

  vein_open(op, id, ptr, len, data, n) {
    refresh();
    const key = decoder.decode(bytes.subarray(ptr, ptr + len));
    const obj = tray[id];
    const a = read(data >>> 3, n);
    try {
      switch (op) {
        case 0: return hold(key);
        case 1: return hold(obj[key]);
        case 2: obj[key] = a[0]; return 0;
        case 3: return hold(Reflect.apply(obj[key], obj, a));
        case 4: return hold(Reflect.construct(obj[key], a));
        case 5: return hold(value => deliver(id, value));
        case 6: {
          const code = a[0];
          if (obj) obj.then(v => deliver(code, v), e => deliver(-code, e));
          else deliver(-code, null);
          return 0;
        }
        case 7: tray[top] = null; return top++;
        case 8: return hold(obj);
        case 9: Reflect.apply(obj[key], obj, a); return 1;
      }
    } catch (error) {
      console.warn('Clot in the needle', key, error);
      return 0;
    }
  },

  // The tape reuses both the argument list and every result slot.
  vein_run(ptr, len) {
    refresh();
    let i = ptr >>> 3;
    const end = i + len;
    try {
      while (i < end) {
        const obj = tray[words[i++]];
        const key = unpack(words[i++]);
        const dest = words[i++];
        const n = words[i++];
        if (n < 0) obj[key] = unpack(words[i++]);
        else {
          const result = Reflect.apply(obj[key], obj, read(i, n));
          if (dest) tray[dest] = result;
          i += n;
        }
      }
      return 1;
    } catch (error) {
      console.warn('Clotted tape', error);
      return 0;
    }
  },
};

try {
  heart = (await WebAssembly.instantiateStreaming(fetch(`./heart.wasm${new URL(import.meta.url).search}`), { env })).instance.exports;
} catch (error) {
  // No Blood, so nobody here can speak. The page has words of its own for that.
  document.querySelector('#dry')?.classList.add('now');
  throw error;
}
heart.__wasm_call_ctors?.();
const size = heart.heart_size();
state = heart.blood_alloc(size, 16) >>> 0;
if (!state) throw Error('Empty blood bag');
refresh();
bytes.fill(0, state, state + size);
deliver(0, null);
