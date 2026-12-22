# react-rolling-wheel

Numbers that roll on real 3D wheels, for React.

- [`packages/react-rolling-wheel`](packages/react-rolling-wheel): the component, its docs and tests
- [`site`](site): the demo site, in Next.js

```sh
pnpm install
pnpm dev        # build the package, then start the site
pnpm test
pnpm build
```

`pnpm dev` uses the built package, so run
`pnpm --filter react-rolling-wheel run build` after changing it.

## Publishing

```sh
npm login
cd packages/react-rolling-wheel
pnpm version patch
pnpm publish
```
