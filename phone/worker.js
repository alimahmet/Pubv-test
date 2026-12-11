// PBUV phone test: runs the Crescent wasm in a worker so the page stays responsive.
// Timings are measured here, around the wasm calls only.
import init, { pbuv_show_wasm, pbuv_verify_wasm, baseline_show_wasm, create_show_proof_wasm, baseline_verify_wasm } from './pkg/crescent.js';

// utils::utc_now_seconds calls this in wasm builds; it returns u64, so it must be a BigInt
globalThis.js_now_seconds = () => BigInt(Math.floor(Date.now() / 1000));

let data = null, proofSpecB64 = null;

// create_show_proof_wasm takes the proof spec as base64url JSON
const b64uText = s => btoa(String.fromCharCode(...new TextEncoder().encode(s))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');

// PBUV: prove with the WebAuthn assertion a, verify with the PBUV checks.
// Baseline (p.mode === 'baseline'): prove with the software device key from the data file,
// signing SHA-256(p.challenge), and verify without PBUV. The timing points are the same.
// baseline_show_wasm reads its inputs as pbuv_show_wasm does; p.proveFn === 'create_show_proof_wasm'
// uses the sample client's function instead, which also validates every curve point of the
// client state and range pk on each call and logs its inputs, so it is slower for that reason.
function proveVerify(a, p) {
  const baseline = p.mode === 'baseline';
  const t0 = performance.now();
  const proof = !baseline ? pbuv_show_wasm(data.client_state, data.range_pk, data.io_locations, data.proof_spec, a)
    : p.proveFn === 'create_show_proof_wasm'
    ? create_show_proof_wasm(data.client_state, data.range_pk, data.io_locations, 'crescent://over_18', p.challenge, proofSpecB64, data.device_priv_pem)
    : baseline_show_wasm(data.client_state, data.range_pk, data.io_locations, data.proof_spec, p.challenge, data.device_priv_pem);
  const t1 = performance.now();
  let ok = false, result;
  try {
    result = baseline
      ? baseline_verify_wasm(proof, data.groth16_vk, data.groth16_pvk, data.range_vk, data.io_locations,
          data.issuer_pem, data.config, data.proof_spec, p.challenge)
      : pbuv_verify_wasm(proof, data.groth16_vk, data.groth16_pvk, data.range_vk, data.io_locations,
          data.issuer_pem, data.config, data.proof_spec, a, p.nonce, p.verifier, p.request, p.rpId, p.origin, p.allowCounter === true);
    ok = true;
  } catch (e) { result = String(e); }
  const t2 = performance.now();
  return { proof, proveMs: t1 - t0, verifyMs: t2 - t1, ok, result };
}

self.onmessage = async (ev) => {
  const m = ev.data;
  try {
    if (m.cmd === 'load') {
      const [wasm, d] = await Promise.all([
        fetch('./pkg/crescent_bg.wasm').then(r => { if (!r.ok) throw new Error('pkg/crescent_bg.wasm: HTTP ' + r.status); return r.arrayBuffer(); }),
        fetch('./' + m.file).then(r => { if (!r.ok) throw new Error(m.file + ': HTTP ' + r.status); return r.json(); }),
      ]);
      if (m.mode === 'baseline' && !d.device_priv_pem) throw new Error(m.file + ' has no device_priv_pem (export it with --with-device-key)');
      await init({ module_or_path: wasm });
      data = d;
      proofSpecB64 = b64uText(d.proof_spec);
      postMessage({ type: 'loaded', name: d.name, file: m.file, wasmBytes: wasm.byteLength });
    } else if (m.cmd === 'once') {
      postMessage({ type: 'progress', text: 'Proving...' });
      postMessage({ type: 'once', ...proveVerify(m.assertion, m.params) });
    } else if (m.cmd === 'repeat') {
      const runs = [];
      for (let i = 0; i < m.n; i++) {
        const r = proveVerify(m.assertion, m.params);
        runs.push({ proveMs: r.proveMs, verifyMs: r.verifyMs, ok: r.ok, bytes: Math.floor(r.proof.length * 3 / 4) });
        postMessage({ type: 'progress', text: `Run ${i + 1} of ${m.n}: prove ${r.proveMs.toFixed(1)} ms, verify ${r.verifyMs.toFixed(1)} ms, ${r.ok ? 'verified' : 'NOT verified: ' + r.result}` });
      }
      postMessage({ type: 'repeat', runs });
    }
  } catch (e) {
    postMessage({ type: 'error', text: String(e && e.stack ? e.message + '\n' + e.stack : e) });
  }
};
