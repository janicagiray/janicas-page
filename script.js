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
  { number: 9, name: "Warm tan",     paint: "#dba97f", text: "black" },
  { number: 10, name: "Dusty violet", paint: "#8f83ad", text: "black" },
  { number: 11, name: "Leaf green",   paint: "#8f9f48", text: "black" },
  { number: 12, name: "Soft pink",    paint: "#dfb3b8", text: "black" },
];

// The paint we're holding. Nothing is picked when the page first loads.
let selectedColor = null;

// How many times we've used the wrong paint.
let mistakes = 0;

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
    showMessage(`Hoy, tanga! Mali! Dapat ${neededNumber}.`, true);
    region.classList.add("wrong");
    setMistakes(mistakes + 1);
    return;
  }

  region.querySelector("path, circle").style.fill = selectedColor.paint;
  region.querySelector("text").style.fill = selectedColor.text;
  region.classList.add("painted");
  showMessage(`${selectedColor.name}: a perfect match!`);
  updateProgress();
}

// Change the mistake count, and show it on the page.
function setMistakes(count) {
  mistakes = count;
  const number = document.querySelector("#mistake-count");
  number.textContent = mistakes;

  // Make the number jump when it goes up, unless they've asked for less motion.
  const lessMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (mistakes > 0 && !lessMotion) {
    number.animate(
      [{ transform: "scale(1.5)" }, { transform: "scale(1)" }],
      { duration: 350, easing: "ease-out" }
    );
  }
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

  document.querySelector("#painted-count").textContent = painted;
  document.querySelector("#total-count").textContent = `/${total}`;
  document.querySelector("#picture").classList.toggle("finished", finished);

  if (finished) {
    showMessage("You finished the painting! Seurat would be proud.");
    startEnding();
  }
}

// ----- The grand ending: the real painting appears, dot by dot -----

const painting = new Image();
painting.src = "images/la-grande-jatte.jpg";

const frame = document.querySelector("#frame");
const canvas = document.querySelector("#reveal");
const context = canvas.getContext("2d");
const pauseTime = 1000;    // Wait a moment first (1000 = 1 second).
const dissolveTime = 7000; // Then take this long to dissolve.
let nextFrame = null;      // The animation step that's coming up next.

function startEnding() {
  frame.scrollIntoView({ behavior: "smooth", block: "center" });

  const dots = makeDots();
  let dotsDrawn = 0;
  let startTime = null;

  // The browser runs this many times a second, and tells us the time.
  function step(now) {
    if (!painting.complete) {
      nextFrame = requestAnimationFrame(step); // Still loading, so try again.
      return;
    }
    if (painting.naturalWidth === 0) {
      return; // The painting couldn't load, so keep the simple ending.
    }
    if (startTime === null) {
      startTime = now;
    }

    // Progress goes from 0 to 1. Squaring it starts slow, then speeds up.
    const progress = (now - startTime - pauseTime) / dissolveTime;
    const amount = Math.min(Math.max(progress, 0), 1) ** 2;
    const dotsWanted = Math.floor(dots.length * amount);
    drawDots(dots.slice(dotsDrawn, dotsWanted));
    dotsDrawn = dotsWanted;

    if (progress < 1) {
      nextFrame = requestAnimationFrame(step);
    } else {
      finishEnding();
    }
  }

  const lessMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (lessMotion) {
    painting.decode().then(() => {
      // Check they haven't started over while the painting was loading.
      if (document.querySelector("#picture.finished")) finishEnding();
    }, () => {});
  } else {
    nextFrame = requestAnimationFrame(step);
  }
}

// Make a grid of dots that covers the picture, then shuffle it.
function makeDots() {
  const dots = [];
  for (let x = 6; x < canvas.width; x += 12) {
    for (let y = 6; y < canvas.height; y += 12) {
      dots.push({ x, y });
    }
  }
  for (let i = dots.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [dots[i], dots[j]] = [dots[j], dots[i]];
  }
  return dots;
}

// Each dot is a little round window onto the real painting.
function drawDots(dots) {
  context.save();
  context.beginPath();
  for (const dot of dots) {
    context.moveTo(dot.x + 8, dot.y);
    context.arc(dot.x, dot.y, 8, 0, Math.PI * 2);
  }
  context.clip();
  context.drawImage(painting, 0, 0, canvas.width, canvas.height);
  context.restore();
}

// Show the whole painting and light up the frame.
function finishEnding() {
  context.drawImage(painting, 0, 0, canvas.width, canvas.height);
  frame.classList.add("glowing");
  showMessage("A Sunday on La Grande Jatte, by Georges Seurat... and you!");
}

// Put everything back to how it was before the ending.
function clearEnding() {
  cancelAnimationFrame(nextFrame);
  context.clearRect(0, 0, canvas.width, canvas.height);
  frame.classList.remove("glowing");
}

// Wipe the picture clean. Setting a style to "" removes it.
function startOver() {
  clearEnding();
  for (const region of document.querySelectorAll(".region")) {
    region.classList.remove("painted");
    region.querySelector("path, circle").style.fill = "";
    region.querySelector("text").style.fill = "";
  }
  setMistakes(0);
  showMessage("A fresh canvas! Pick a paint to begin.");
  updateProgress();
}

document.querySelector("#reset").addEventListener("click", startOver);

// Show how many shapes there are when the page first loads.
updateProgress();
