function createGrid(n) {
  let boxSize = 960 / n;
  for (let i = 0; i < n * n; i++) {
    const box = document.createElement("div");
    box.classList.add("squareDiv");
    box.style.width = boxSize + "px";
    box.style.height = boxSize + "px";
    mainContainer.appendChild(box);
    box.addEventListener("mouseover", (e) => {
      // e.target.classList.add("onMouseOver");  This is used for fixed styles
      const r = Math.floor(Math.random() * 256);
      const g = Math.floor(Math.random() * 256);
      const b = Math.floor(Math.random() * 256);
      e.target.style.backgroundColor = `rgb(${r},${g},${b})`;
    });
  }
}
const mainContainer = document.querySelector("#container");
createGrid(16);
const userInputButton = document.querySelector("#userInput");
userInputButton.addEventListener("click", () => {
  let userInput = prompt("Please enter the number of squares per side", 16);
  if (userInput === null) {
    return;
  }
  let input = Number(userInput);
  if (
    Number.isNaN(input) ||
    !Number.isInteger(input) ||
    input > 100 ||
    input <= 0
  ) {
    alert("Please enter a valid integer value less than 100");
  } else {
    mainContainer.innerHTML = "";
    createGrid(input);
  }
});
