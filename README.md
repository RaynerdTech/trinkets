# Trinkets

22 animated elements you can copy: a waving Santa, a spinning naira coin, liquid metal and jelly buttons, a black hole loader, a neon sign and more. Each one comes as HTML, as a React component, and as a GIF, a transparent WebP or an MP4.

```
npm install
npm run build
npm start
```

Then open http://localhost:3000.

## Where things are

| Folder | What is in it |
| --- | --- |
| `src/` | The elements. `kit.js` holds the small 3D engine they share. |
| `media/` | One recorded clip per element. The WebP, GIF and MP4 files are all made from these during the build. |
| `build/` | Turns `src/` and `media/` into the site in `dist/`. |

The 3D elements are ray marched in WebGL 2 with no libraries. A copied snippet needs nothing else on the page.
