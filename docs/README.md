# Documentation

- [API and events](API.md)
- [Materials, motion and source references](MATERIALS.md)
- [Accessibility and reduced motion](../ACCESSIBILITY.md)
- [Verification and release](../RELEASE.md)
- [Contributing](../CONTRIBUTING.md)
- [Security and reporting](../SECURITY.md)

Eight top-level component folders each carry their own JavaScript, native demo, README, MIT notice and package. The umbrella re-exports them. The explicit Pages build allowlists browser files and writes a deployment SHA. All artwork is drawn with Canvas and generated in the source; no asset network calls are needed. Short input-triggered animation frames stop at rest and are canceled on disconnection; reduced motion presents the settled frame immediately. Screenshots and attribution live in GitHub docs, separate from exported packages.
