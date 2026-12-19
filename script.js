// Our paints, loosely based on the colors in Seurat's painting.
// "text" is the color of the number, chosen so it's readable on the paint.
const colors = [
  { number: 1, name: "Pale sky",     paint: "#dfe6d8", text: "black" },
  { number: 2, name: "River blue",   paint: "#8fb0c4", text: "black" },
  { number: 3, name: "Sunlit grass", paint: "#c9c65a", text: "black" },
  { number: 4, name: "Shaded grass", paint: "#4f6b3a", text: "white" },
  { number: 5, name: "Tree trunk",   paint: "#6b4a3a", text: "white" },
  { number: 6, name: "Evening navy", paint: "#2e2f4f", text: "white" },
  { number: 7, name: "Parasol red",  paint: "#c9573a", text: "black" },
  { number: 8, name: "Cream",        paint: "#f3e6c8", text: "black" },
];

// The paint we're holding. Nothing is picked when the page first loads.
let selectedColor = null;

// Find the empty palette box in index.html.
const palette = document.querySelector("#palette");

// For each color, make a button and put it in the palette.
for (const color of colors) {
  const button = document.createElement("button");
  button.type = "button";
  button.textContent = color.number;
  button.title = color.name;
  button.setAttribute("aria-label", `${color.number}: ${color.name}`);
  button.setAttribute("aria-pressed", "false");
  button.style.backgroundColor = color.paint;
  button.style.color = color.text;
  button.addEventListener("click", () => pickColor(color, button));
  palette.append(button);
}

// Pick up a paint, and mark its button as the chosen one.
function pickColor(color, button) {
  selectedColor = color;
  for (const other of palette.children) {
    other.setAttribute("aria-pressed", "false");
  }
  button.setAttribute("aria-pressed", "true");
}

// Make every shape in the picture listen for clicks.
for (const region of document.querySelectorAll(".region")) {
  region.addEventListener("click", () => paintRegion(region));
  // When the shake finishes, remove it so it can happen again.
  region.addEventListener("animationend", () => region.classList.remove("wrong"));
}

// Fill a shape, but only if we're holding the right paint.
function paintRegion(region) {
  if (selectedColor === null) {
    showMessage("Pick a paint first.", true);
    return;
  }

  // data-number is text, so turn it into a number before comparing.
  const neededNumber = Number(region.dataset.number);

  if (selectedColor.number !== neededNumber) {
    showMessage(`Hoy tanga! Mali! Dapat ${neededNumber}.`, true);
    region.classList.add("wrong");
    return;
  }

  region.querySelector("path, circle").style.fill = selectedColor.paint;
  region.querySelector("text").style.fill = selectedColor.text;
  region.classList.add("painted");
  showMessage(`${selectedColor.name}: a perfect match!`);
  updateProgress();
}

// Show a short note under the picture. Errors turn red and pop.
function showMessage(text, isError = false) {
  const message = document.querySelector("#message");
  message.textContent = text;
  message.classList.toggle("error", isError);

  if (isError) {
    message.animate(
      [
        { transform: "scale(0.8)" },
        { transform: "scale(1.15)" },
        { transform: "scale(1)" },
      ],
      { duration: 300 }
    );
  }
}

// Count the painted shapes, and celebrate when they're all done.
function updateProgress() {
  const total = document.querySelectorAll(".region").length;
  const painted = document.querySelectorAll(".region.painted").length;
  const finished = painted === total;

  document.querySelector("#progress").textContent = `${painted} of ${total} painted`;
  document.querySelector("#picture").classList.toggle("finished", finished);

  if (finished) {
    showMessage("You finished the painting! Seurat would be proud.");
  }
}

// Wipe the picture clean. Setting a style to "" removes it.
function startOver() {
  for (const region of document.querySelectorAll(".region")) {
    region.classList.remove("painted");
    region.querySelector("path, circle").style.fill = "";
    region.querySelector("text").style.fill = "";
  }
  showMessage("A fresh canvas! Pick a paint to begin.");
  updateProgress();
}

document.querySelector("#reset").addEventListener("click", startOver);

// Show "0 of 28 painted" when the page first loads.
updateProgress();
