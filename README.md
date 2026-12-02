# Boolean Network · Dynamics Lab

A modern, browser-based rebuild of the original ASP.NET Boolean Network simulator. Generate reproducible random networks, edit individual nodes, and explore how their binary states evolve over time.

[Open the live app](https://kumquatpye2.github.io/BooleanNetwork/) · [GitHub repository](https://github.com/KumquatPye2/BooleanNetwork)

No runtime dependencies, server application, account, database, or API keys are needed. All computation and experiment files stay in the browser.

## Run locally

Requires Node.js 22 or newer. There are no packages to download.

```sh
npm ci --ignore-scripts
npm run dev
```

Open <http://127.0.0.1:4173>. To serve the production output:

```sh
npm run build
npm start
```

The local server binds to loopback by default. Set `HOST=0.0.0.0` and `PORT` through your shell or hosting environment when needed. It is intended for previews; deploy the static files using an HTTPS static host for production.

## Use the simulator

- Choose **N** (1–256 nodes), **K** (0–5 distinct inputs per node, at most N), iterations (1–2,000), and a 32-bit unsigned seed. Generate the network.
- The chart shows nodes as columns and steps as rows. Teal means on; dark means off. The gold column marks the selected node, and the gold row marks the selected step. Long histories scroll vertically.
- Click the chart or use the timeline to inspect a state. Select a node in the diagram or dropdown to inspect its rule. Networks above 64 nodes show the selected node and its inputs in the diagram.
- **Run simulation** reruns from the initial state. **Step** appends one update after the last computed step. **Reset** returns to the initial state and clears history.
- Edit a node's initial state, ordered input IDs, and decimal function number, then apply changes to rerun. Empty inputs create a constant node.
- Save/open JSON experiments, export history as CSV, or download a PNG of the dynamics. Import errors leave the current experiment intact. Regenerating replaces edits; save experiments you want to keep.

Updates are synchronous: every rule reads the same previous state. Initial states and truth-table outputs are independently sampled with probability 0.5; self-connections are allowed. The seed reproduces the new generator, not the original application's unseeded random sequence.

The attractor statistic analyzes all computed steps, even when inspecting an earlier step. A period-one repeat is a fixed point; longer repeats form cycles. “Not reached” means no repeated complete state was observed during this run.

### Function-number compatibility

The original `bin/NKC.dll` was inspected and its `Node.CalculateNextState()` behavior checked directly. The first input is the most significant input bit. In input order `00…0` through `11…1`, outputs are read from the function number's most significant truth-table bit to its least significant bit. For K = 2, function 6 is XOR, function 1 is AND, and function 7 is OR. The zero-input functions are constants 0 and 1. BigInt avoids signed 32-bit overflow at K = 5.

## Validate and build

```sh
npm run check
npm test
npm run build
```

Tests cover original rule compatibility, synchronous evolution, repeat detection, reproducible generation, import validation, CSV export, constants, and maximum experiment size. GitHub Actions runs checks and packages `dist/` on pushes to main and pull requests.

The build copies only the allowlisted browser assets from `public/`. The original ASP.NET markup, debug configuration, and DLL/PDB files are preserved in the repository for reference and are never included in deployment output.

## Deploy

Publish **only `dist/`**. Relative asset URLs work at a domain root or under a repository subpath. The app does not need a server runtime or SPA routing rewrites. `public/_headers` supplies security headers on hosts supporting that format; an HTML Content Security Policy also applies on other hosts.

### GitHub Pages

1. In the repository, open **Settings → Pages** and choose **GitHub Actions** as the source.
2. Open **Actions → Deploy GitHub Pages → Run workflow**, using `main`.
3. Wait for the deployment job; its environment link is the live URL.

Publication is manual. CI alone does not publish the app. Private repositories require an eligible GitHub plan for Pages. A private source repository does not by itself make the Pages website private; choose hosting and access controls appropriate for the desired audience. See [GitHub's Pages workflow documentation](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages).

### Other static hosts

- **Netlify:** connect the repository. `netlify.toml` sets `npm run build` and `dist` automatically.
- **Cloudflare Pages / other static hosting:** build command `npm run build`, output directory `dist`, Node.js 22 or newer. No environment secrets are needed.
- **Existing web server:** build locally and upload the contents of `dist/` to the site's web root. Configure HTTPS and serve JavaScript with a JavaScript MIME type.

## Project layout

| Path | Purpose |
| --- | --- |
| `public/` | Browser UI, simulation engine, styles, security headers |
| `scripts/` | Dependency-free build and local preview server |
| `tests/` | Simulation regression tests using Node's built-in test runner |
| `.github/workflows/` | CI and manual GitHub Pages deployment |
| `BooleanNetwork.aspx`, `Dynamics.aspx`, `Web.config`, `bin/` | Unmodified original application artifacts; C# source was not present |

No license has been added; repository ownership and licensing remain with the owner.
