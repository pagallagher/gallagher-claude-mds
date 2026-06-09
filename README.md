# Gallagher Agent Library

Meta repository for installing shared prompt libraries from GitHub.

## Purpose

- Install `caveman` and `lean-ctx` from GitHub
- Keep the installation commands centralized
- Avoid maintaining local agent markdown files when the libraries live upstream

## Install

```bash
npm install
npm run install-caveman
npm run install-lean-ctx
```

Or install both at once:

```bash
npm run install-dependencies
```

## Consuming the local agent definition

This repository also exports the centralized `agents/agent.md` file as part of the package.

```js
import { agent, agentPath, getAgent } from '@gallagher/agent-library';

console.log(agent);
console.log(agentPath);
```

One-line project usage:

```bash
npm install @gallagher/agent-library && node -e "import { agent } from '@gallagher/agent-library'; console.log(agent.slice(0, 80))"
```

If you want the raw markdown file from a consuming project, the file is available at:

`node_modules/@gallagher/agent-library/agents/agent.md`

## Installed repositories

- `github:juliusbrussee/caveman`
- `github:yvgude/lean-ctx`

## Notes

This repo is both a lightweight installer for the two GitHub libraries and a centralized package export for the `agents/agent.md` definition.
