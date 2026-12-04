# Portfolio Publication and Security Controls

## Status
Public repository and report access confirmed by repository owner. Target release: v2.0.0. Automated scanning and owner review are required before visibility changes. This document is not a security certification.

## Public-safe CI (Phase 14)
The remote workflow retains cross-browser execution, the CI quality gate and sanitized Allure publication. It does not upload Playwright HTML, raw Allure results, private Allure reports, mixed history or raw execution logs. Raw command output remains in the ephemeral runner workspace; failure details are investigated locally or with Docker. The private report may be generated on the runner for verification but is not published. GitHub infrastructure and approved aggregate logs remain visible.

Public history uses the separate artifact `allure-public-history-v2` (requested retention 90 days). Legacy combined private/public history stays in an offline private archive. A fresh public history series is intentional unless an individually reviewed legacy public history is separately migrated. No automatic legacy import is performed. History continuity is bounded by artifact availability. Never re-run legacy workflows on historical refs after publication.

## Owner review checklist
- Fetch and inspect all remote branches and tags, tracked paths and reachable Git history.
- Run dependency audit and secret scans of the current tracked source and Git history. Investigate every finding; published SauceDemo demo credentials are not real secrets.
- Review source, documentation, commit metadata, issues, pull requests, release assets, packages, Actions logs and artifact contents for private data.
- Back up historic private Actions runs, artifacts and history outside the repository. Remove unapproved historical runs/artifacts before changing visibility; deletion is irreversible.
- Verify new public-safe workflow while private. Review its logs and every published artifact; check public report contents including history. No raw private artifacts should be present.
- Change repository visibility only after review passes. Re-run the current workflow and verify public report and repository access signed out.
- Enable appropriate security features and fork approval controls; do not expose secrets to untrusted PRs.
- Release only the reviewed commit; never attach private reports, screenshots, storage state, or raw evidence to the release.

## Residual limitations
A clean secret scan is not proof of complete security. Test coverage is limited to the documented demo application; Docker and remote CI use different Node.js runtimes. Local and Docker history are independent of public CI history. Historical documents describe their original milestone; this document supersedes their former remote artifact and history policies.
