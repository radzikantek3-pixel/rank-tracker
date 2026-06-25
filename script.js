const actionButton = document.querySelector("#actionButton");
const message = document.querySelector("#message");

actionButton.addEventListener("click", () => {
  message.textContent = "Dziala! Projekt jest gotowy do edycji.";
});
