const nameInput = document.querySelector("#name");
const greeting = document.querySelector("#greeting");
const greetButton = document.querySelector("#greet");

greetButton.addEventListener("click", () => {
  const name = nameInput.value.trim();
  greeting.textContent = name ? `Hello, ${name}!` : "Hello, world!";
});
