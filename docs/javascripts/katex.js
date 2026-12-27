// Render the math written with pymdownx.arithmatex (generic mode) using KaTeX.
// document$ also fires after instant navigation, so every page gets rendered.
document$.subscribe(({ body }) => {
  renderMathInElement(body, {
    delimiters: [
      { left: "$$", right: "$$", display: true },
      { left: "$", right: "$", display: false },
      { left: "\\(", right: "\\)", display: false },
      { left: "\\[", right: "\\]", display: true },
    ],
  });
});
