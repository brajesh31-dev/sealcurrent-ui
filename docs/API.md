# API and integration

Load one module in a browser client (or use the umbrella). Each component emits `sealcurrent-change` on an effective user state change. Events bubble and cross the shadow root. Programmatic setters are silent and present the final state immediately. Read or write properties after `customElements.whenDefined` in framework integrations.

| Component | Initial state | Value and event.detail |
| --- | --- | --- |
| [Seal Impression](../seal-impression/README.md) | `{"count": 0}` | 0–4 impressions; action emits {count}. |
| [Ink Dilution](../ink-dilution/README.md) | `{"value": 45}` | 0–100 integer percent; emits {value}. |
| [Silk Tension](../silk-tension/README.md) | `{"value": 38}` | 0–100 integer percent; emits {value}. |
| [Layer Proof](../layer-proof/README.md) | `{"layers": 3}` | Bitmask layers: 1 celadon, 2 red clay, 4 carbon. Emits {layers}. |
| [Burnish Traverse](../burnish-traverse/README.md) | `{"value": 0}` | 0–100 integer percent in 20-point steps; emits {value}. |
| [Stone Cradle](../stone-cradle/README.md) | `{"yaw": -7, "pitch": 9}` | value {yaw,pitch}; both axes are integer degrees −24 to 24. Emits {yaw,pitch}. |
| [Grain Loupe](../grain-loupe/README.md) | `{"material": "mulberry"}` | value is mulberry, bamboo, or silk. Emits {material}. |
| [Paste Gate](../paste-gate/README.md) | `{"open": false}` | boolean open; emits {open}. |

For single-key controls write `element.value` (aliases: Paste Gate also exposes `open`); Stone Cradle takes an object. Initial attributes use each schema key, except Grain Loupe reads `value` and Paste Gate uses the presence of `open`. Controls read initial attributes on connection and do not observe mutations. Numeric inputs clamp and round; Burnish Traverse snaps to increments of 20. Events update your state synchronously; animations are not a promise that an external operation succeeded.

These elements are browser-only and are not form-associated. For an application form mirror values into named fields, handle reset yourself and validate submitted values normally. The shadow structure and Canvas paths are not public APIs.
