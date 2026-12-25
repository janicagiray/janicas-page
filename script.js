// Everything that's different about each painting. The shapes themselves
// are in each painting's own page, like index.html and great-wave.html.
// For each paint, "text" is the color of its number, chosen so it's readable.
const paintings = {
  // These paints are loosely based on the colors in Seurat's painting.
  "la-grande-jatte": {
    image: "images/la-grande-jatte.jpg",
    ending: "dots", // See endings.js.
    finishedMessage: "You finished the painting! Seurat would be proud.",
    endingMessage: "A Sunday on La Grande Jatte, by Georges Seurat... and you!",
    colors: [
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
    ],
  },
  // These are a little brighter than the colors in Henri's painting.
  "snow-in-new-york": {
    image: "images/snow-in-new-york.jpg",
    ending: "snowfall", // See endings.js.
    revealTime: 9000, // A little longer, so the snow has time to settle.
    finishedMessage: "You finished the painting! Henri would be proud.",
    endingMessage: "Snow in New York, by Robert Henri... and you!",
    colors: [
      { number: 1, name: "Winter sky",  paint: "#dcd6b0", text: "black" },
      { number: 2, name: "Fresh snow",  paint: "#f4f0e2", text: "black" },
      { number: 3, name: "Gray slush",  paint: "#bbb5a2", text: "black" },
      { number: 4, name: "Misty blue",  paint: "#8fa3a6", text: "black" },
      { number: 5, name: "Stone",       paint: "#8d8268", text: "black" },
      { number: 6, name: "Brownstone",  paint: "#7a5238", text: "white" },
      { number: 7, name: "Dark brown",  paint: "#4a3529", text: "white" },
      { number: 8, name: "Old brick",   paint: "#7d2f27", text: "white" },
      { number: 9, name: "Coat black",  paint: "#25272e", text: "white" },
      { number: 10, name: "Scarf red",   paint: "#c0332f", text: "white" },
      { number: 11, name: "Lamplight",   paint: "#e0a63a", text: "black" },
      { number: 12, name: "Chestnut",    paint: "#a65f35", text: "white" },
    ],
  },
  // These are based on the inks in Hokusai's print.
  "great-wave": {
    image: "images/great-wave.jpg",
    ending: "inks", // See endings.js.
    revealTime: 13000, // Slower than the others, so we can enjoy each ink.
    finishedMessage: "You finished the picture! Hokusai would be proud.",
    endingMessage: "The Great Wave, by Katsushika Hokusai... and you!",
    colors: [
      { number: 1, name: "Sand sky",      paint: "#ecd6a8", text: "black" },
      { number: 2, name: "Cloud cream",   paint: "#f3e8d2", text: "black" },
      { number: 3, name: "Storm gray",    paint: "#96918c", text: "black" },
      { number: 4, name: "Foam white",    paint: "#fbf8ec", text: "black" },
      { number: 5, name: "Pale sea",      paint: "#b4d6d9", text: "black" },
      { number: 6, name: "Ocean blue",    paint: "#2f689f", text: "white" },
      { number: 7, name: "Deep indigo",   paint: "#17305e", text: "white" },
      { number: 8, name: "Rosy cheeks",   paint: "#efb5a0", text: "black" },
      { number: 9, name: "Straw",         paint: "#d6b26a", text: "black" },
      { number: 10, name: "Dawn pink",     paint: "#ead0c0", text: "black" },
      { number: 11, name: "Boat orange",   paint: "#e0935f", text: "black" },
      { number: 12, name: "Dark thatch",   paint: "#6f5a4a", text: "white" },
    ],
  },
  // These are based on the colors in Van Gogh's painting.
  "starry-night": {
    image: "images/starry-night.jpg",
    ending: "brushstrokes", // See endings.js.
    finishedMessage: "You finished the painting! Van Gogh would be proud.",
    endingMessage: "The Starry Night, by Vincent van Gogh... and you!",
    colors: [
      { number: 1, name: "Night blue",    paint: "#2a4794", text: "white" },
      { number: 2, name: "Sky blue",      paint: "#5f8bc9", text: "black" },
      { number: 3, name: "Pale blue",     paint: "#aac8e2", text: "black" },
      { number: 4, name: "Deep navy",     paint: "#1a2244", text: "white" },
      { number: 5, name: "Moon gold",     paint: "#e8b828", text: "black" },
      { number: 6, name: "Star glow",     paint: "#e6e48c", text: "black" },
      { number: 7, name: "Cypress green", paint: "#24402f", text: "white" },
      { number: 8, name: "Bark brown",    paint: "#74452b", text: "white" },
      { number: 9, name: "Misty green",   paint: "#a5c9b0", text: "black" },
      { number: 10, name: "Hill violet",   paint: "#5760ad", text: "white" },
      { number: 11, name: "Olive",         paint: "#8f9842", text: "black" },
      { number: 12, name: "Moonlight",     paint: "#f4f0da", text: "black" },
    ],
  },
};

// Each page says which painting it shows, in <body data-painting="...">.
const currentPainting = paintings[document.body.dataset.painting];
const colors = currentPainting.colors;

// The paint we're holding. Nothing is picked when the page first loads.
let selectedColor = null;

// How many times we've used the wrong paint.
let mistakes = 0;

// Find the empty palette box in the page.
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
    saveProgress();
    return;
  }

  fillRegion(region);
  showMessage(`${selectedColor.name}: a perfect match!`);
  saveProgress();

  const finished = updateProgress();
  if (finished) {
    showMessage(currentPainting.finishedMessage);
    startEnding();
  }
}

// ----- Easter egg: a secret code that finishes the painting -----

// Click these paints in this order, with no other clicks in between.
const secretCode = "6-4-9-4";
let lastClicks = [];

document.addEventListener("click", (event) => {
  // Remember the last four clicks. Anything that isn't a paint counts as "other".
  const button = event.target.closest("#palette button");
  lastClicks.push(button ? button.textContent : "other");
  lastClicks = lastClicks.slice(-4);

  const alreadyFinished = document.querySelector("#picture.finished");
  if (lastClicks.join("-") === secretCode && !alreadyFinished) {
    finishPainting();
  }
});

// Paint every shape that's left, then start the grand ending.
function finishPainting() {
  for (const region of document.querySelectorAll(".region:not(.painted)")) {
    fillRegion(region);
  }
  saveProgress();
  updateProgress();
  showMessage(currentPainting.finishedMessage);
  startEnding();
}

// Color a shape in with the paint that matches its number.
function fillRegion(region) {
  const color = colors.find((color) => color.number === Number(region.dataset.number));
  region.querySelector("path, circle").style.fill = color.paint;
  region.classList.add("painted");
}

// Change the mistake count, and show it on the page.
function setMistakes(count, jump = true) {
  mistakes = count;
  const number = document.querySelector("#mistake-count");
  number.textContent = mistakes;

  // Make the number jump when it goes up, unless they've asked for less motion.
  const lessMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (jump && mistakes > 0 && !lessMotion) {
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

// Count the painted shapes, and tell us if they're all done.
function updateProgress() {
  const total = document.querySelectorAll(".region").length;
  const painted = document.querySelectorAll(".region.painted").length;
  const finished = painted === total;

  document.querySelector("#painted-count").textContent = painted;
  document.querySelector("#total-count").textContent = `/${total}`;
  document.querySelector("#picture").classList.toggle("finished", finished);
  return finished;
}

// ----- The grand ending: the real painting appears -----

const painting = new Image();
painting.src = currentPainting.image;

const frame = document.querySelector("#frame");
const canvas = document.querySelector("#reveal");
const paints = document.querySelector("#paints");
const context = canvas.getContext("2d");
const pauseTime = 1000;  // Wait a moment first (1000 = 1 second).
// Then take this long to show the painting: 7 seconds, unless it has its own time.
const revealTime = currentPainting.revealTime ?? 7000;
let nextFrame = null;    // The animation step that's coming up next.

function startEnding() {
  frame.scrollIntoView({ behavior: "smooth", block: "center" });

  let draw = null;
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
      draw = endings[currentPainting.ending](); // Get this painting's ending ready.
    }

    // Progress goes from 0 to 1, once the pause is over.
    const timePassed = now - startTime - pauseTime;
    const progress = Math.min(timePassed / revealTime, 1);
    if (progress > 0) draw(progress);

    if (progress < 1) {
      nextFrame = requestAnimationFrame(step);
    } else {
      finishEnding();
    }
  }

  const lessMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (lessMotion) {
    skipToEnding();
  } else {
    nextFrame = requestAnimationFrame(step);
  }
}

// Show the finished painting right away, without the animation.
function skipToEnding() {
  painting.decode().then(() => {
    // Check they haven't started over while the painting was loading.
    if (document.querySelector("#picture.finished")) finishEnding();
  }, () => {});
}

// Show the whole painting and light up the frame.
function finishEnding() {
  context.clearRect(0, 0, canvas.width, canvas.height);
  context.drawImage(painting, 0, 0, canvas.width, canvas.height);
  frame.classList.add("glowing");
  paints.classList.add("ended"); // Swap the paints for the replay button.
  showMessage(currentPainting.endingMessage);
}

// Put everything back to how it was before the ending.
function clearEnding() {
  cancelAnimationFrame(nextFrame);
  context.clearRect(0, 0, canvas.width, canvas.height);
  frame.classList.remove("glowing");
  paints.classList.remove("ended");
}

// Go back to our own painting, then watch the ending again.
function replayEnding() {
  clearEnding();
  showMessage(currentPainting.finishedMessage);
  startEnding();
}

document.querySelector("#replay").addEventListener("click", replayEnding);

// Wipe the picture clean. Setting a style to "" removes it.
function startOver() {
  clearEnding();
  for (const region of document.querySelectorAll(".region")) {
    region.classList.remove("painted");
    region.querySelector("path, circle").style.fill = "";
  }
  setMistakes(0);
  showMessage("A fresh canvas! Pick a paint to begin.");
  updateProgress();
  saveProgress();
}

document.querySelector("#reset").addEventListener("click", startOver);

// ----- Saving: the browser remembers each painting's progress -----

// Each painting is saved under its own name, so they don't mix.
const saveName = `paint-by-numbers: ${document.body.dataset.painting}`;

// Save which shapes are painted (by their place in the list) and the mistakes.
function saveProgress() {
  const regions = [...document.querySelectorAll(".region")];
  const painted = [];
  regions.forEach((region, index) => {
    if (region.classList.contains("painted")) painted.push(index);
  });
  try {
    const progress = { total: regions.length, painted, mistakes };
    localStorage.setItem(saveName, JSON.stringify(progress));
  } catch {
    // Some browsers block saving. You can still paint without it.
  }
}

// Put back what we saved last time, if there is anything.
function loadProgress() {
  let saved = null;
  try {
    saved = JSON.parse(localStorage.getItem(saveName));
  } catch {
    // We couldn't read it, so start with a blank picture.
  }

  const regions = document.querySelectorAll(".region");
  // If the picture's shapes have changed since then, the old save won't fit.
  if (saved === null || saved.total !== regions.length) return;

  for (const index of saved.painted) {
    fillRegion(regions[index]);
  }
  setMistakes(saved.mistakes, false);
  if (saved.painted.length > 0) {
    showMessage("Welcome back! Pick a paint to keep going.");
  }
}

// When the page first loads, pick up where we left off.
loadProgress();
const alreadyFinished = updateProgress();
if (alreadyFinished) {
  skipToEnding();
}
