// All border effects are CSS animations and start automatically.
// Keyboard shortcuts make it easy to browse the scrollable examples.
const board = document.querySelector(".board");

document.addEventListener("keydown", (event) => {
  if (event.key === "Home") board.scrollTo({ top: 0, behavior: "smooth" });
  if (event.key === "End") board.scrollTo({ top: board.scrollHeight, behavior: "smooth" });
});
