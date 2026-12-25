// ----- The grand endings: ways for the real painting to appear -----
//
// Each function here gets its ending ready, then gives back a "draw" function.
// script.js calls draw many times a second. "progress" goes from 0 (the start)
// to 1 (the end).

const endings = {
  dots: makeDotsEnding,
  brushstrokes: makeBrushstrokesEnding,
  inks: makeInksEnding,
};

// A random number between two others.
function randomBetween(low, high) {
  return low + Math.random() * (high - low);
}

// Draw the real painting, but only inside the shape we've just outlined.
function drawPaintingInside() {
  context.save();
  context.clip();
  context.drawImage(painting, 0, 0, canvas.width, canvas.height);
  context.restore();
}

// ----- Dots, like the ones Seurat painted with -----

function makeDotsEnding() {
  // Make a grid of dots that covers the picture, then shuffle it.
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

  let dotsDrawn = 0;
  return function draw(progress) {
    // Squaring the progress starts slow, then speeds up.
    const dotsWanted = Math.floor(dots.length * progress ** 2);

    // Each dot is a little round window onto the real painting.
    context.beginPath();
    for (const dot of dots.slice(dotsDrawn, dotsWanted)) {
      context.moveTo(dot.x + 8, dot.y);
      context.arc(dot.x, dot.y, 8, 0, Math.PI * 2);
    }
    drawPaintingInside();
    dotsDrawn = dotsWanted;
  };
}

// ----- The Great Wave: printed one ink at a time -----

// Woodblock prints were made with a separate carved block for each color.
// These pictures are the real print, split up into its different inks.
const inkLayers = [];
if (document.body.dataset.painting === "great-wave") {
  for (const name of ["lines", "pale-blue", "deep-blue", "sky"]) {
    const layer = new Image();
    layer.src = `images/great-wave-${name}.webp`;
    inkLayers.push(layer);
  }
}

function makeInksEnding() {
  // The printer rubs the back of the paper with a round pad called a baren.
  // This is its path: back and forth, in three rows from top to bottom.
  const rubs = [];
  const rows = 3;
  for (let row = 0; row < rows; row++) {
    for (let step = 0; step <= 40; step++) {
      const across = row % 2 === 0 ? step / 40 : 1 - step / 40;
      rubs.push({ x: across * canvas.width, y: (row + 0.5) * canvas.height / rows });
    }
  }
  const rubSize = 290;
  const paperStrength = 0.65; // 0 is see-through, and 1 hides our painting.
  const paperTime = 0.08;                             // First, a thin sheet of paper.
  const inkTime = (0.9 - paperTime) / inkLayers.length; // Then each ink gets a turn.

  function drawLayer(layer) {
    // If a layer couldn't load, skip it. The whole print still appears at the end.
    if (!layer.complete || layer.naturalWidth === 0) return;
    context.drawImage(layer, 0, 0, canvas.width, canvas.height);
  }

  return function draw(progress) {
    context.clearRect(0, 0, canvas.width, canvas.height);

    // Thin paper fades in over our painting, so we can still see it underneath.
    context.globalAlpha = Math.min(progress / paperTime, 1) * paperStrength;
    context.fillStyle = "#f7f0e0";
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.globalAlpha = 1;

    inkLayers.forEach((layer, index) => {
      const amount = (progress - paperTime - index * inkTime) / inkTime;
      if (amount <= 0) return; // Not this ink's turn yet.
      if (amount >= 1) {
        drawLayer(layer); // This ink is finished.
        return;
      }

      // The ink shows up wherever the baren has rubbed so far.
      const rubbed = rubs.slice(0, Math.ceil(rubs.length * amount));
      context.save();
      context.beginPath();
      for (const rub of rubbed) {
        context.moveTo(rub.x + rubSize, rub.y);
        context.arc(rub.x, rub.y, rubSize, 0, Math.PI * 2);
      }
      context.clip();
      drawLayer(layer);
      context.restore();
      drawBaren(rubbed[rubbed.length - 1]);
    });

    // Last of all, the whole print fades in, with the texture of its real paper.
    if (progress > 0.9) {
      context.globalAlpha = (progress - 0.9) / 0.1;
      context.drawImage(painting, 0, 0, canvas.width, canvas.height);
      context.globalAlpha = 1;
    }
  };
}

// A baren is a flat pad wrapped in bamboo leaf, with a twisted handle.
function drawBaren(place) {
  context.save();
  context.translate(place.x, place.y);
  context.scale(1.3, 1.3); // Change this to make the baren bigger or smaller.
  context.shadowColor = "rgb(60 40 10 / 0.45)";
  context.shadowBlur = 24;
  context.shadowOffsetY = 10;
  context.fillStyle = "#d9b87a";
  context.beginPath();
  context.arc(0, 0, 105, 0, Math.PI * 2);
  context.fill();

  // The folds in the leaf.
  context.shadowColor = "transparent";
  context.strokeStyle = "rgb(140 100 45 / 0.45)";
  context.lineWidth = 3;
  for (let y = -80; y <= 80; y += 20) {
    const halfWidth = Math.sqrt(100 ** 2 - y ** 2);
    context.beginPath();
    context.moveTo(-halfWidth, y);
    context.lineTo(halfWidth, y);
    context.stroke();
  }

  // The handle across the middle.
  context.lineCap = "round";
  for (const [color, width] of [["#8a6330", 36], ["#c79d58", 26]]) {
    context.strokeStyle = color;
    context.lineWidth = width;
    context.beginPath();
    context.moveTo(-82, 0);
    context.lineTo(82, 0);
    context.stroke();
  }
  context.restore();
}

// ----- The Starry Night: it paints itself, stroke by stroke -----

// The direction of Van Gogh's own brushstrokes, measured from the painting.
// Each letter is one small square of it. 0 is flat, and each step after that
// (1, 2 ... 9, a, b ... z) turns 5 degrees.
const brushDirections = [
  "zzrnx8c80pcc624m88731xvvuuvvwy2vturprsrsuvxzz123",
  "0zlgciir1931116a2f820xwvuvvtvz69psqoprrsuvxz0356",
  "2z484urwua1011451173xwxwvvsno2bdjpoooopptuwy1466",
  "32463ywzok0110121032yyxxxwwa90lhdhlmnnnnqruw0577",
  "88863001jny35100zy010zzzyz1551vx8ahkllmmnprtv899",
  "bba74221knx4a5zxwxy00011342354469636fhjklnnnldef",
  "bca64431jjk1imwvuuwyz112444577aa9036bgiihhhfegii",
  "bb965421ic3xrsstuvxx0123456799bdjw5abefeddc84omo",
  "ba976421g91yvtstvwxx01256789abcegklfeddcbb84zsrr",
  "99875320edxwvuttuuvw02579abcbbdec7tpicbb9953yvts",
  "a976421zie2vsttutssux579aceeeeff93yxz9a987520yvt",
  "a87642zwlihttsqunrpos9aceffgghhf720z078875420zyx",
  "876521hikiissrlmmnlkoieghiiijjji3111367765320zxw",
  "776410hhiijssssvrmjjjgeffmklnnnt0133578753210yxw",
  "55552zhgiijsssttsjhggecb83wtsstx146788752100zywv",
  "63431zkhhhksutsssheddcb9641xvvvx157acc92yyyxxvtu",
  "iu840y5fhhiqtssux7dcca87530wvuvy17aceffvuvvttsrt",
  "dc64osdfhhiptsswz58a965431ywusrrlefffhorrsutsstu",
  "8424ffhhhhiqtpptz59c755320xvurlijlnmknpppqrtuuvx",
  "434475ojhihltnlm08ee73320ywvuspd6zuqqqpppqqswwx1",
  "531343ljhhhivrhebiii3221zwvvuuwy20zwtsssqqsvyvtr",
  "210356ghfghjvve93wqqz100zyvwwxxw0zyxvtttsrswwqoo",
  "yz1567fhgiiitsh50wvwxxyyzyvvwwwxxxwwwvvvvvqrtvuw",
  "y13779fhjjkjkmi0zwvwwxxxxwuuvvxy01xxxwvvwuuwyyxx",
  "024676ggiijjjid3ywwxxyyxvvutwwwxz20zwutvvsttuttu",
  "235674aehiiiihb92xvwxzzywwvtvvvvx0wvuuuutsqqqrrr",
  "4345635fjhhgfed93yvvx12zwvuptttuvusssuwssrqqqsuw",
  "2321111iiggfeedb6zwwz33zxwskvvvvvusutuyuuqsrtwy0",
  "0430yyykigeefeeec2z145wxxwsjyyxxwvtuwyyusvyzxyz0",
  "03zxxwtnifcaggfggf2224zuvvrmwzwwwvuvxyzvuyz0zx02",
  "1zywxvomhdffffghih1zz110z4snszwz001xuwutvwwyysx1",
  "00zyzpkjediiffihjluy0z0ztddka2ptxzy210ppsvvxxwzz",
  "00zy0ghgfgijhilkmmh0zybgjffjf1eloz0100rmotwxyy00",
  "00zz2cgddhkmnmnonig9ov1gjdfhiwvkr00xz010zyxzz000",
  "03yy1wd97flmoklmkffbbcuwv00yyvq0z22xvz310z0yyzy0",
  "4dkswu088djmmijkia9adfyzzz0mkkotur7vtr120021wxxx",
  "fiijhn4aafhiigggdbbdgiz0000gimnnoruspipg201wtxyv",
  "3r9efiffghhffggfedfhkk0000259uvpqtutmhjmu00uotww",
];

// The stars, and the moon at the end: where they are and how big.
const stars = [
  { x: 188, y: 55, size: 98 },
  { x: 431, y: 38, size: 51 },
  { x: 649, y: 46, size: 74 },
  { x: 779, y: 90, size: 51 },
  { x: 1166, y: 116, size: 98 },
  { x: 438, y: 249, size: 74 },
  { x: 1350, y: 339, size: 87 },
  { x: 614, y: 484, size: 56 },
  { x: 69, y: 677, size: 54 },
  { x: 240, y: 717, size: 69 },
  { x: 668, y: 800, size: 131 },
  { x: 1721, y: 262, size: 199 },
];

function makeBrushstrokesEnding() {
  // Paint with a copy of the real painting, as if it were a color.
  const copy = document.createElement("canvas");
  copy.width = canvas.width;
  copy.height = canvas.height;
  copy.getContext("2d").drawImage(painting, 0, 0, copy.width, copy.height);
  const paint = context.createPattern(copy, "no-repeat");

  // Look up which way the brush goes at one spot.
  function directionAt(x, y) {
    const rows = brushDirections.length;
    const columns = brushDirections[0].length;
    const row = Math.min(Math.max(Math.floor(y / canvas.height * rows), 0), rows - 1);
    const column = Math.min(Math.max(Math.floor(x / canvas.width * columns), 0), columns - 1);
    return parseInt(brushDirections[row][column], 36) * 5 * Math.PI / 180;
  }

  // Follow the directions for a few steps, to make one curved stroke.
  function makeStroke(x, y) {
    const points = [{ x, y }];
    let angle = directionAt(x, y);
    if (Math.random() < 0.5) angle += Math.PI;
    for (let i = 0; i < 7; i++) {
      let next = directionAt(x, y);
      // A stroke has no front or back, so don't let it turn around.
      if (Math.cos(next - angle) < 0) next += Math.PI;
      angle = next;
      x += Math.cos(angle) * 17;
      y += Math.sin(angle) * 17;
      points.push({ x, y });
    }
    return points;
  }

  // Start in the middle of the big swirl, and spin outward.
  const swirl = { x: 1002, y: 494 };
  const strokes = [];
  for (let gridX = 0; gridX <= canvas.width; gridX += 28) {
    for (let gridY = 0; gridY <= canvas.height; gridY += 28) {
      const x = gridX + randomBetween(-12, 12);
      const y = gridY + randomBetween(-12, 12);
      const turn = Math.atan2(y - swirl.y, x - swirl.x) / (Math.PI * 2);
      let order = Math.hypot(x - swirl.x, y - swirl.y) + turn * 420;

      // The stars wait until last, then light up one after another.
      stars.forEach((star, index) => {
        const distance = Math.hypot(x - star.x, y - star.y);
        if (distance < star.size) order = 10000 + index * 1000 + distance;
      });
      strokes.push({ points: makeStroke(x, y), order });
    }
  }
  strokes.sort((a, b) => a.order - b.order);

  // The sky and village take most of the time, and the stars get the rest.
  const firstStar = strokes.findIndex((stroke) => stroke.order >= 10000);
  const strokeTime = 0.05;
  strokes.forEach((stroke, index) => {
    if (index < firstStar) {
      stroke.start = index / firstStar * 0.68;
    } else {
      const place = (index - firstStar) / (strokes.length - firstStar);
      stroke.start = 0.72 + place * 0.23;
    }
  });

  let lastProgress = 0;
  return function draw(progress) {
    context.strokeStyle = paint;
    context.lineCap = "round";
    context.lineJoin = "round";
    context.lineWidth = 38;
    for (const stroke of strokes) {
      if (stroke.start > progress) break; // This one, and the rest, come later.
      if (stroke.start + strokeTime < lastProgress) continue; // Already done.

      const amount = Math.min((progress - stroke.start) / strokeTime, 1);
      const length = Math.max(2, Math.ceil(stroke.points.length * amount));
      context.beginPath();
      for (const point of stroke.points.slice(0, length)) {
        context.lineTo(point.x, point.y);
      }
      context.stroke();
    }
    lastProgress = progress;
  };
}
