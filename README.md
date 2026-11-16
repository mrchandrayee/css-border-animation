# CSS Border Animation

[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-blue?style=for-the-badge&logo=github)](https://mrchandrayee.github.io/css-border-animation/)
[![HTML](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org) [![CSS](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org) [![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org)
[![License: MIT](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](./LICENSE)

A standalone responsive recreation of the uploaded 20.27-second screen recording.

## Seven examples shown

1. Dashed Border
2. Rainbow Border
3. Pulse Border
4. Corner Draw
5. Shine Border
6. Electric Border
7. Morph Border

## Visible CSS transcribed from the recording

```css
.dashed {
  border: 3px dashed #38bdf8;
  animation: dash 1s linear infinite;
}

.rainbow::before {
  background: linear-gradient(
    45deg, red, orange, yellow, green,
    blue, indigo, violet, red
  );
  background-size: 400%;
  animation: rainbow 4s linear infinite;
}

.pulse::before {
  inset: 0;
  border-radius: inherit;
  border: 2px solid #818cf8;
  background: transparent;
  animation: pulseBorder 2s ease-out infinite;
}

.corner::before {
  inset: -2px;
  background:
    linear-gradient(#22c55e,#22c55e) top left / 3px 3px no-repeat,
    linear-gradient(#22c55e,#22c55e) top left / 3px 3px no-repeat,
    linear-gradient(#22c55e,#22c55e) bottom right / 3px 3px no-repeat,
    linear-gradient(#22c55e,#22c55e) bottom right / 3px 3px no-repeat;
  animation: cornerDraw 2s linear infinite;
}

.shine::before {
  inset: 0;
  background: linear-gradient(
    120deg, transparent,
    rgba(255,255,255,.4), transparent
  );
  width: 60px;
  left: -100px;
  z-index: 0;
  animation: shine 2s linear infinite;
}

.electric {
  border: 2px solid #a855f7;
  animation: flicker .2s infinite alternate;
}

.morph {
  border: 3px solid #f97316;
  animation: morph 3s ease-in-out infinite;
}
```

## Important source note

The recording shows the page title, seven example names, and the CSS declarations above. It does not show the complete original HTML, all base styles, or the full `@keyframes` definitions. Those supporting parts have been reconstructed so every effect runs in this project. The dashed preview is rendered as an animated dashed-border treatment; its CSS animation is a visual recreation because the source snippet does not show the original keyframe body.

## Run locally

1. Extract the ZIP.
2. Open `index.html` in any modern browser.
3. Scroll inside the orange-bordered panel to view all seven animations.

No npm install, framework, build step, or internet connection is needed.

## Files

- `index.html` — examples and code panels
- `style.css` — all seven border animations and responsive styling
- `script.js` — Home/End keyboard scrolling
- `README.md` — setup and source notes

## 👨‍💻 Author

**mrchandrayee** · [GitHub](https://github.com/mrchandrayee)

## 📄 License

[MIT License](./LICENSE)
