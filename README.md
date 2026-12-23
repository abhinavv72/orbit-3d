# Orbit 3D

The space-themed 3D website of **Abhinav Srivastava**, Full Stack & AI Engineer.

**Live: [abhinavsrivastava.pages.dev](https://abhinavsrivastava.pages.dev)** · [One-page profile](https://abhinavsrivastava.pages.dev/profile) · [Resume](https://abhinavsrivastava.pages.dev/resume)

![The home screen: name and title beside a 3D planet](public/assets/seo/og-image.png)

## What's in it

- **A 3D planet** with an asteroid belt, drawn with custom shaders. On phones, a lighter version spins when you drag it.
- **A 3D skills keyboard**: press a key to see the tool behind it.
- **Projects as planets**: each one opens to explain how it works.
- **A quick profile page** with no 3D and no loading screen, for recruiters in a hurry.
- **AI for business**: pick a problem and see how an automation would handle it.

## Built to stay fast

- 3D scenes load only when needed and pause when they are off screen.
- Phones get a light scene first. If a device is slow, it falls back to a picture of the planet.
- Visitors who prefer reduced motion get a still version, and can turn animations on.
- The whole site is exported as static files, so there is no server to wake up.

## Tech

Next.js 16, React 19, TypeScript, Tailwind CSS, Three.js, React Three Fiber, GSAP and Motion.

## Run it

Needs Node.js 20.9 or newer and pnpm.

```bash
pnpm install
pnpm dev
```

To export the static site into `out/`:

```bash
PAGES=1 pnpm build
```

Most of the text lives in `src/data`. The settings in `.env.example` are optional.

## License

The code is under the [MIT License](LICENSE). My photo, resume and personal details are not part of that licence, so please replace them if you reuse this.
