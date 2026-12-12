// Runs the C++ solver (compiled to WebAssembly) off the main thread.
import { WASI, File, OpenFile, PreopenDirectory, ConsoleStdout } from './vendor/browser_wasi_shim/index.js';

let ex = null;

const bytes = (ptr, n) => new Uint8Array(ex.memory.buffer, ptr, n).slice();
const state = () => bytes(ex.state_ptr(), 54);

async function gunzipIfNeeded(buf) {
  const u8 = new Uint8Array(buf);
  // Some hosts already decode .gz on the fly; only decompress real gzip data.
  if (u8[0] !== 0x1f || u8[1] !== 0x8b) return u8;
  const stream = new Blob([u8]).stream().pipeThrough(new DecompressionStream('gzip'));
  return new Uint8Array(await new Response(stream).arrayBuffer());
}

async function init() {
  post({ type: 'progress', text: 'Downloading pattern database (3.6 MB)…' });
  const [wasmBuf, dbBuf] = await Promise.all([
    fetch('solver.wasm').then((r) => { if (!r.ok) throw new Error('solver.wasm ' + r.status); return r.arrayBuffer(); }),
    fetch('corner.bin.gz').then((r) => { if (!r.ok) throw new Error('corner.bin.gz ' + r.status); return r.arrayBuffer(); }),
  ]);
  post({ type: 'progress', text: 'Unpacking database…' });
  const db = await gunzipIfNeeded(dbBuf);

  const fds = [
    new OpenFile(new File([])),
    ConsoleStdout.lineBuffered((m) => console.log('[solver]', m)),
    ConsoleStdout.lineBuffered((m) => console.warn('[solver]', m)),
    new PreopenDirectory('/db', new Map([['corner.bin', new File(db, { readonly: true })]])),
  ];
  const wasi = new WASI([], [], fds);
  const { instance } = await WebAssembly.instantiate(wasmBuf, { wasi_snapshot_preview1: wasi.wasiImport });
  wasi.initialize(instance);
  ex = instance.exports;
  ex.reset();
  post({ type: 'ready', state: state(), dbBytes: db.length });
}

function post(msg) { self.postMessage(msg); }

self.onmessage = async ({ data }) => {
  try {
    if (data.type === 'init') return await init();
    if (!ex) throw new Error('Solver not loaded yet');
    switch (data.type) {
      case 'reset':
        ex.reset();
        return post({ type: 'state', id: data.id, state: state() });
      case 'move':
        ex.apply_move(data.move);
        return post({ type: 'state', id: data.id, state: state(), solved: !!ex.is_solved() });
      case 'scramble': {
        ex.reset();
        const n = ex.scramble(data.length, data.seed >>> 0);
        return post({ type: 'scrambled', id: data.id, moves: [...bytes(ex.moves_ptr(), n)], state: state() });
      }
      case 'solve': {
        if (ex.is_solved()) return post({ type: 'solved', id: data.id, moves: [], ms: 0 });
        const t0 = performance.now();
        const k = ex.solve();
        const ms = performance.now() - t0;
        if (k < 0) throw new Error('No solution found');
        return post({ type: 'solved', id: data.id, moves: [...bytes(ex.moves_ptr(), k)], ms });
      }
    }
  } catch (err) {
    post({ type: 'error', id: data.id, message: err && err.message ? err.message : String(err) });
  }
};
