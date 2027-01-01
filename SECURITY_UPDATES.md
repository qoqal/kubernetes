# Dependency security update (2027-01-01)

The old Create React App dependency tree contains hundreds of vulnerable packages,
including domutils (GHSA-42h4-gpjh-8xhf). Its patched major version is not a safe
drop-in override for the old consumers. This change removes react-scripts and
its vulnerable build chain and uses Vite with Vitest instead.

Use Node.js 24 and npm 11 or newer. Run `npm ci`, `npm test -- --coverage`,
`npm run build`, and `npm audit` in the frontend directory. `npm start` still
serves port 3000 and production output still goes to `build/` for the existing
Docker/nginx deployment. JSX source files now have the `.jsx` extension.
The old CRA service worker is retired to allow cached clients to receive updates.
Offline caching is no longer enabled. Internet Explorer is not supported by Vite.

All Docker Node stages use the Node.js 24 release line and install from committed
lockfiles with `npm ci`. Production backend images omit development dependencies.
API/worker dependencies are updated where present; Redis remains on its compatible
3.1.2 callback API, which passes the dependency audit. The separate body-parser
dependency is replaced by Express's JSON middleware.

The new GitHub workflow audits all npm manifests, builds the frontend, and runs
checks on pushes, pull requests, and weekly. Dependabot checks npm dependencies
and GitHub Actions weekly. Existing deployment workflows are preserved.

An npm audit checks published advisories for the resolved npm packages. It does
not prove that application code, deployed services, or container OS packages are
free of vulnerabilities. Container builds and a live PostgreSQL/Redis deployment
must be verified in an environment providing those services.

## Local validation

- Clean `npm ci` installs passed for every manifest.
- `npm audit` reports zero vulnerabilities including development dependencies.
- Frontend tests, coverage runs and production builds passed.
- Development server, nested route fallback, source transformation and Host checks passed.
- API HTTP GET/POST and index limit checks passed with PostgreSQL and Redis stubbed.
- Server and worker syntax checks passed.
- Docker is unavailable in the editing environment, so image builds and OS package scans were not run.
