# Virtual Lab Template (`titan-sandbox`)

Standard starter repository for Virtual Labs in **`titan-sandbox`**.

Mark this repository as a **Template repository** under **Settings → General → Template repository**.

## Included Governance Controls
- `.github/workflows/ci.yml` — Thin caller invoking `titan-sandbox/vlab-security-ci/.github/workflows/lab-verify.yml`.
- `.github/workflows/guard.yml` — Tamper-proof `pull_request_target` guard that blocks PRs editing `.github/**` or `docs/lab.manifest.json`.
- `.github/CODEOWNERS` — Requires `@titan-sandbox/security-reviewers` approval on governance, manifest, dependency, and `index.html` changes.
- `docs/lab.manifest.json` — Machine-readable trainer intake and capabilities contract.
