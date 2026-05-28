# Nitro Nested Dynamic Route Reproduction

Minimal reproduction for Nitro generating an invalid Rollup chunk filename pattern from a nested dynamic route.

## Setup

```bash
npm install
npm run build
```

## Route

```text
server/api/applications/[id]/context.get.ts
```

If the bug is present, `npm run build` fails with:

```text
"[id]" is not a valid placeholder in the "output.chunkFileNames" pattern.
```
