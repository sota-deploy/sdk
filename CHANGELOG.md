# Changelog: @sota-io/sdk

## 1.4.0 (2026-12-05)

- `getAccount()` and the `Account` type (`GET /v1/account`), with `connectors_enabled`.
- `getProjectConnectors(projectId)` and the `ProjectConnectors` types (`GET /v1/projects/{id}/connectors`, sota Enterprise): what an app's `sota.connectors.json` asks for, what is allowed and what the owner still has to do. Returns `null` when the API has connectors switched off. Connectors are being rolled out and not available yet.
- Model connections (sota Enterprise; being rolled out, not available yet): `Account.models_enabled` and `Account.models` (`AccountModels`, `AccountModelConnection`: provider, default model, test state and the environment variable names an app gets, plus the dashboard page where the owner adds a connection; never a key), and `getProjectModels(projectId)` with the `ProjectModels`, `ProjectModelConnection` and `ProjectModelVariable` types (`GET /v1/projects/{id}/models`: the account variables an app gets, overridden names, whether they are in the running app, whether a redeploy is needed). Returns `null` when the API has model connections switched off.
- Password protection per app (sota Enterprise): `Project.enterprise_access` (`ProjectEnterpriseAccess`: `mode` of type `EnterpriseAccessMode`, `sso` | `password` | `sso_and_password`, and `password_set`), as `GET /v1/projects/{id}` answers it for an Enterprise app while the platform has the feature switched on. Read only: there is no SDK call that sets or reads a password; the owner or an admin manages it in the sota dashboard.

## 1.3.1 (2026-11-18)

- Maintenance release: rebuilt against the current sota.io API, changelog added. No API changes.

## 1.3.0 (2026-05-19)

- Deploy from inline files or a git URL; git connection on projects.
