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

let totalImages = 0;
let finishedImages = 0;
let imagesReady = false;


// Image file numbers
let bonnieFiles = [291, 293, 294, 295, 296, 297, 298, 299, 300, 301, 303];

let chicaFiles = [65, 69, 216, 228, 229, 230, 231, 232, 233, 234, 235, 236, 237, 239, 279, 281];

let foxyFiles = [242, 243, 396, 397, 398, 399, 400, 401, 402, 403, 404, 405, 406, 407, 408, 409, 410, 411, 412, 413, 415];

let freddyLightsFiles = [307, 308, 309, 310, 311, 312, 313, 314, 315, 316, 317, 318, 319, 320, 321, 322, 323, 324, 325, 326, 348];

let freddyPeekabooFiles = [39, 485, 489, 490, 491, 493, 495, 496, 497, 498, 499, 500, 501, 502, 503, 504, 505, 506, 507, 508, 509, 510, 511, 512, 513, 514, 515, 516, 517, 518, 519, 520];


// Load images
function loadImageGroup(files, folder, array) {

  totalImages += files.length;

  for (let i = 0; i < files.length; i++) {

    let path = folder + files[i] + ".png";

    loadImage(
      path,

      function(img) {
        array[i] = img;
        finishedImages++;

        console.log("Loaded:", path);

        checkImages();
      },

      function(error) {
        console.error("Failed:", path);
        finishedImages++;

        checkImages();
      }
    );
  }
}


// Check whether all images finished loading
function checkImages() {

  if (finishedImages === totalImages) {

    imagesReady = true;

    console.log("ALL IMAGES FINISHED LOADING!");

    if (bonnie.length > 0) {
      currentBonnie = random(bonnie);
    }
  }
}


function setup() {

  createCanvas(1280, 720);

  imageMode(CENTER);

  background(220);

  // Bonnie
  loadImageGroup(
    bonnieFiles,
    "FNaF 1 Textures/Jumpscares/Bonnie/",
    bonnie
  );

  // Chica
  loadImageGroup(
    chicaFiles,
    "FNaF 1 Textures/Jumpscares/Chica/",
    chica
  );

  // Foxy
  loadImageGroup(
    foxyFiles,
    "FNaF 1 Textures/Jumpscares/Foxy/",
    foxy
  );

  // Freddy Lights Out!
  loadImageGroup(
    freddyLightsFiles,
    "FNaF 1 Textures/Jumpscares/Freddy/Lights Out!/",
    freddyLights
  );

  // Freddy Peekaboo!
  loadImageGroup(
    freddyPeekabooFiles,
    "FNaF 1 Textures/Jumpscares/Freddy/Peekaboo!/",
    freddyPeekaboo
  );
}


function draw() {

  background(220);

  if (!imagesReady) {

    fill(0);
    textAlign(CENTER, CENTER);
    textSize(30);

    text(
      "Loading Images: " + finishedImages + " / " + totalImages,
      width / 2,
      height / 2
    );

    return;
  }

  if (currentBonnie) {

    image(
      currentBonnie,
      width / 2,
      height / 2,
      width,
      height
    );

  }
}





// let bonnie;

// function setup() {
//   createCanvas(1280, 720);
//   background(220);

//   console.log("Starting Bonnie image load...");

//   loadImage(
//     "FNaF 1 Textures/Jumpscares/Bonnie/291.png",

//     function(img) {
//       console.log("BONNIE LOADED!");
//       console.log("Width:", img.width);
//       console.log("Height:", img.height);

//       bonnie = img;

//       imageMode(CORNER);
//       image(bonnie, 0, 0, width, height);
//     },

//     function(error) {
//       console.error("BONNIE FAILED TO LOAD:", error);
//     }
//   );
// }

// function draw() {
// }


