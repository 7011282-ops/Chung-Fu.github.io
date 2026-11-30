// Main Project Proposal
// Chung-Fu Liao
// 11/30/2026

// Extra for Experts:
// - describe what you did to take this project "above and beyond"


let bonnie = [];
let chica = [];
let foxy = [];
let freddyLights = [];
let freddyPeekaboo = [];
let currentBonnie;


function preload() {
  // Bonnie images
  let bonnieFiles = [291, 293, 294, 295, 296, 297, 298, 299, 300, 301, 303];

  for (let number of bonnieFiles) {
    bonnie.push(loadImage("FNaF 1 Textures/Jumpscares/Bonnie/" + number + ".png"));
  }

  // Chica images
  let chicaFiles = [65, 69, 216, 228, 229, 230, 231, 232, 233, 234, 235, 236, 237, 239, 279, 281];

  for (let number of chicaFiles) {
    chica.push(loadImage("FNaF 1 Textures/Jumpscares/Chica/" + number + ".png"));
  }

  // Foxy images
  let foxyFiles = [242, 243, 396, 397, 398, 399, 400, 401, 402, 403, 404, 405, 406, 407, 408, 409, 410, 411, 412, 413, 415];

  for (let number of foxyFiles) {
    foxy.push(loadImage("FNaF 1 Textures/Jumpscares/Foxy/" + number + ".png"));
  }

  // Freddy Lights Out! images
  let freddyLightsFiles = [307, 308, 309, 310, 311, 312, 313, 314, 315, 316, 317, 318, 319, 320, 321, 322, 323, 324, 325, 326, 348];

  for (let number of freddyLightsFiles) {
    freddyLights.push(loadImage("FNaF 1 Textures/Jumpscares/Freddy/Lights Out!/" + number + ".png"));
  }

  // Freddy Peekaboo! images
  let freddyPeekabooFiles = [39, 485, 489, 490, 491, 493, 495, 496, 497, 498, 499, 500, 501, 502, 503, 504, 505, 506, 507, 508, 509, 510, 511, 512, 513, 514, 515, 516, 517, 518, 519, 520];

  for (let number of freddyPeekabooFiles) {
    freddyPeekaboo.push(loadImage("FNaF 1 Textures/Jumpscares/Freddy/Peekaboo!/" + number + ".png"));
  }
}



function setup() {
  createCanvas(1280, 720);
  imageMode(CENTER);

  currentBonnie = random(bonnie);
}

function draw() {
  background(220);
  image(currentBonnie, width / 2, height / 2);
}




// let bonnie;

// function preload() {
//   bonnie = loadImage("FNaF 1 Textures/Jumpscares/Bonnie/291.png");
// }

// function setup() {
//   createCanvas(1280, 720);
//   imageMode(CENTER);
// }

// function draw() {
//   background(220);

//   if (bonnie) {
//     image(bonnie, width / 2, height / 2);
//   }
// }






