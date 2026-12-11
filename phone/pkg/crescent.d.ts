/* tslint:disable */
/* eslint-disable */

export function baseline_show_wasm(client_state_b64url: string, range_pk_b64url: string, io_locations_str: string, proof_spec_json: string, challenge: string, device_priv_key: string): string;

export function baseline_verify_wasm(show_proof_b64url: string, vk_b64url: string, pvk_b64url: string, range_vk_b64url: string, io_locations_str: string, issuer_pem: string, config_str: string, proof_spec_json: string, challenge: string): string;

export function create_show_proof_wasm(client_state_b64url: string, range_pk_b64url: string, io_locations_str: string, disc_uid: string, challenge: string, proof_spec: string, device_priv_key?: string | null): string;

export function main(): void;

export function pbuv_show_wasm(client_state_b64url: string, range_pk_b64url: string, io_locations_str: string, proof_spec_json: string, webauthn_json: string): string;

export function pbuv_verify_wasm(show_proof_b64url: string, vk_b64url: string, pvk_b64url: string, range_vk_b64url: string, io_locations_str: string, issuer_pem: string, config_str: string, proof_spec_json: string, webauthn_json: string, nonce: string, verifier_id: string, request: string, rp_id: string, origin: string, allow_counter: boolean): string;

export type InitInput = RequestInfo | URL | Response | BufferSource | WebAssembly.Module;

export interface InitOutput {
    readonly memory: WebAssembly.Memory;
    readonly baseline_show_wasm: (a: number, b: number, c: number, d: number, e: number, f: number, g: number, h: number, i: number, j: number, k: number, l: number) => [number, number, number, number];
    readonly baseline_verify_wasm: (a: number, b: number, c: number, d: number, e: number, f: number, g: number, h: number, i: number, j: number, k: number, l: number, m: number, n: number, o: number, p: number, q: number, r: number) => [number, number, number, number];
    readonly create_show_proof_wasm: (a: number, b: number, c: number, d: number, e: number, f: number, g: number, h: number, i: number, j: number, k: number, l: number, m: number, n: number) => [number, number, number, number];
    readonly main: () => void;
    readonly pbuv_show_wasm: (a: number, b: number, c: number, d: number, e: number, f: number, g: number, h: number, i: number, j: number) => [number, number, number, number];
    readonly pbuv_verify_wasm: (a: number, b: number, c: number, d: number, e: number, f: number, g: number, h: number, i: number, j: number, k: number, l: number, m: number, n: number, o: number, p: number, q: number, r: number, s: number, t: number, u: number, v: number, w: number, x: number, y: number, z: number, a1: number, b1: number, c1: number) => [number, number, number, number];
    readonly __wbindgen_exn_store: (a: number) => void;
    readonly __externref_table_alloc: () => number;
    readonly __wbindgen_externrefs: WebAssembly.Table;
    readonly __wbindgen_free: (a: number, b: number, c: number) => void;
    readonly __wbindgen_malloc: (a: number, b: number) => number;
    readonly __wbindgen_realloc: (a: number, b: number, c: number, d: number) => number;
    readonly __externref_table_dealloc: (a: number) => void;
    readonly __wbindgen_start: () => void;
}

export type SyncInitInput = BufferSource | WebAssembly.Module;

/**
 * Instantiates the given `module`, which can either be bytes or
 * a precompiled `WebAssembly.Module`.
 *
 * @param {{ module: SyncInitInput }} module - Passing `SyncInitInput` directly is deprecated.
 *
 * @returns {InitOutput}
 */
export function initSync(module: { module: SyncInitInput } | SyncInitInput): InitOutput;

/**
 * If `module_or_path` is {RequestInfo} or {URL}, makes a request and
 * for everything else, calls `WebAssembly.instantiate` directly.
 *
 * @param {{ module_or_path: InitInput | Promise<InitInput> }} module_or_path - Passing `InitInput` directly is deprecated.
 *
 * @returns {Promise<InitOutput>}
 */
export default function __wbg_init (module_or_path?: { module_or_path: InitInput | Promise<InitInput> } | InitInput | Promise<InitInput>): Promise<InitOutput>;
