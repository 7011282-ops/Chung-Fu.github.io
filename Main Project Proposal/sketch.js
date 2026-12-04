// Main Project Proposal
// Chung-Fu Liao
// 11/30/2026

// Extra for Experts:
// - describe what you did to take this project "above and beyond"






let assets = {

  // Jumpscares
  bonnie: [],
  chica: [],
  foxy: [],
  freddyLights: [],
  freddyPeekaboo: [],

  // Locations
  backstage: [],
  diningHall: [],
  eastHallCorner: [],
  eastHall: [],

  // Numbers & Nights
  CameraAndNight: [],
  CustomNightAndRareScreens: [],
  Numbers: [],

  // Office
  officeDoorLeft: [],
  officeDoorRight: [],

  officeLightLeft: [],
  officeLightRight: [],

  officePower: [],

  officeFan: [],
  officeMonitor: [],

  officeMap: [],
  officeInside: [],
  officeOther: [],
  officeHalloweene: [],

  // Cameras
  cameras: [],

  // UI
  static: [],

  // Main Menu
  menuTitle: [],
  menuContinue: [],
  menuNewGame: [],

  menuFreddy: [],

  // Static Effects
  staticFull: [],
  staticDivided: [],

};





// let bonnie = [];
// let chica = [];
// let foxy = [];
// let freddyLights = [];
// let freddyPeekaboo = [];

// let currentBonnie;

// let totalImages = 0;
// let finishedImages = 0;
// let imagesReady = false;


// Image file numbers
let bonnieFiles = [291, 293, 294, 295, 296, 297, 298, 299, 300, 301, 303];

let chicaFiles = [65, 69, 216, 228, 229, 230, 231, 232, 233, 234, 235, 236, 237, 239, 279, 281];

let foxyFiles = [242, 243, 396, 397, 398, 399, 400, 401, 402, 403, 404, 405, 406, 407, 408, 409, 410, 411, 412, 413, 415];

let freddyLightsFiles = [307, 308, 309, 310, 311, 312, 313, 314, 315, 316, 317, 318, 319, 320, 321, 322, 323, 324, 325, 326, 348];

let freddyPeekabooFiles = [39, 485, 489, 490, 491, 493, 495, 496, 497, 498, 499, 500, 501, 502, 503, 504, 505, 506, 507, 508, 509, 510, 511, 512, 513, 514, 515, 516, 517, 518, 519, 521];

// Freddy animation
let freddyFrame = 0;
let freddyTimer = 0;
let freddySpeed = 500;

// Static animation
let staticFrame = null;
let staticTimer = 0;
let staticSpeed = 100;


// Load images
// function loadImageGroup(files, folder, array) {

//   totalImages += files.length;

//   for (let i = 0; i < files.length; i++) {

//     let path = folder + files[i] + ".png";

//     loadImage(
//       path,

//       function(img) {
//         array[i] = img;
//         finishedImages++;

//         console.log("Loaded:", path);

//         checkImages();
//       },

//       function(error) {
//         console.error("Failed:", path);
//         finishedImages++;

//         checkImages();
//       }
//     );
//   }
// }

let imageGroups = {


  // JUMPSCARES


  bonnie: {
    folder: "FNaF 1 Textures/Jumpscares/Bonnie/",
    files: bonnieFiles
  },

  chica: {
    folder: "FNaF 1 Textures/Jumpscares/Chica/",
    files: chicaFiles
  },

  foxy: {
    folder: "FNaF 1 Textures/Jumpscares/Foxy/",
    files: foxyFiles
  },

  freddyLights: {
    folder: "FNaF 1 Textures/Jumpscares/Freddy/Lights Out!/",
    files: freddyLightsFiles
  },

  freddyPeekaboo: {
    folder: "FNaF 1 Textures/Jumpscares/Freddy/Peekaboo!/",
    files: freddyPeekabooFiles
  },


  // LOCATIONS


  backstage: {
    folder: "FNaF 1 Textures/Locations/Backstage/",
    files: [83, 205, 354, 358]
  },

  diningHall: {
    folder: "FNaF 1 Textures/Locations/Dining Hall/",
    files: [48, 90, 120, 215, 222, 492]
  },

  eastHallCorner: {
    folder: "FNaF 1 Textures/Locations/E. Hall Corner/",
    files: [49, 220, 451, 476, 486, 549, 550, 551, 552]
  },

  eastHall: {
    folder: "FNaF 1 Textures/Locations/East Hall/",
    files: [67, 221, 226, 487, 546, 554]
  },

  // NUMBERS & NIGHTS

  CameraAndNight: {
    folder: "FNaF 1 Textures/Numbers & Nights/Camera and Nights/",
    files: [42, 165, 166, 167, 168, 169, 170, 171, 172, 173, 174, 175, 176, 177, 189, 207, 208, 209, 251, 350, 
      351, 352, 433, 443, 444, 445, 446, 447, 448, 449, 450, 453, 454, 471, 472, 473, 474, 475, 477, 481, 524, 
      526, 530, 531, 532, 533, 534, 535, 537, 538, 541, 542, 572, 574, 576]
  }, // 444 Five Nights at Freddy's 449 Continue, 448 NewGame

  CustomNightAndRareScreens: {
    folder: "FNaF 1 Textures/Numbers & Nights/Custom Night and Rare Screens/",
    files: [520, 525, 527, 528, 529, 536, 543, 544, 545, 548]
  },
  
  Numbers: {
    folder: "FNaF 1 Textures/Numbers & Nights/Numbers/",
    files: [52, 81, 82, 84, 85, 86, 87, 123, 128, 146, 147, 148, 150, 151, 152, 153, 154, 158, 159, 178, 179, 180, 
      181, 182, 183, 184, 185, 186, 187, 191, 192, 193, 194, 195, 196, 197, 198, 199, 200, 201, 202, 203, 238, 249, 
      252, 253, 254, 255, 256, 257, 258, 259, 260, 261, 262, 263, 264, 265, 266, 267, 268, 269, 270, 271, 272, 273,
      274, 275, 276, 277, 278, 328, 339, 341, 342, 343, 344, 345, 346, 347, 349, 353, 360, 361, 362, 363, 364, 365,
      366, 367, 368, 369, 370, 371, 372, 373, 374, 375, 376, 377, 378, 379, 380, 381, 382, 383, 384, 385, 386, 387, 
      394, 395, 414, 416, 417, 418, 419, 421, 422, 423, 424, 425, 426, 427, 428, 429, 457, 458, 459, 460, 461, 462, 
      463, 464, 465, 466, 467, 468, 469, 470, 556, 557, 558, 559, 560, 561, 562, 563, 564, 565, 566, 567, 568, 569]
  },
  // OFFICE IMAGE GROUPS
  


  officeDoorLeft: {
    folder: "FNaF 1 Textures/Office/Door & Lights/L. Door/",
    files: [89, 91, 92, 93, 94, 95, 96, 97, 98, 99, 100, 101, 102, 103, 104, 105]
  },

  officeDoorRight: {
    folder: "FNaF 1 Textures/Office/Door & Lights/R. Door/",
    files: [88, 106, 107, 108, 109, 110, 111, 112, 113, 114, 115, 116, 117, 118, 119, 121]
  },

  officeLightLeft: {
    folder: "FNaF 1 Textures/Office/Door & Lights/L. Light/",
    files: [122, 124, 125, 130]
  },

  officeLightRight: {
    folder: "FNaF 1 Textures/Office/Door & Lights/R. Light/",
    files: [47, 131, 134, 135]
  },

  officeFan: {
    folder: "FNaF 1 Textures/Office/Fan/",
    files: [57, 59, 60]
  },

  officeMap: {
    folder: "FNaF 1 Textures/Office/Map/",
    files: [145, 149, 155, 157, 160, 161, 163, 164]
  },

  officeMonitor: {
    folder: "FNaF 1 Textures/Office/Monitor/",
    files: [46, 132, 133, 136, 137, 138, 139, 140, 141, 142, 144]
  },

  officeInside: {
    folder: "FNaF 1 Textures/Office/Office Inside/",
    files: [58, 126, 127, 225, 227, 304, 305]
  },

  officeOther: {
    folder: "FNaF 1 Textures/Office/Other/",
    files: [210, 522, 523, 539, 573]
  },


  // Main Menu


  menuTitle: {
    folder: "FNaF 1 Textures/Numbers & Nights/Camera and Nights/",
    files: [444]
  },

  menuContinue: {
    folder: "FNaF 1 Textures/Numbers & Nights/Camera and Nights/",
    files: [449]
  },

  menuNewGame: {
    folder: "FNaF 1 Textures/Numbers & Nights/Camera and Nights/",
    files: [448]
  },

  menuFreddy: {
    folder: "FNaF 1 Textures/Static & Menu/Menu/",
    files: [431, 440, 441, 442]
  },


  // STATIC EFFECTS

  staticDivided: {
    folder: "FNaF 1 Textures/Static & Menu/Divided Static/",
    files: [4, 6, 8, 9, 10, 21, 22, 25, 430, 434, 435, 436, 437, 438, 439]
  },

  staticFull: {
    folder: "FNaF 1 Textures/Static & Menu/Full Static/",
    files: [12, 13, 14, 15, 16, 17, 18, 20]
  },


  

};





// Check whether all images finished loading
// function checkImages() {

//   if (finishedImages === totalImages) {

//     imagesReady = true;

//     console.log("ALL IMAGES FINISHED LOADING!");

//     if (bonnie.length > 0) {
//       currentBonnie = random(bonnie);
//     }
//   }
// }


// function setup() {

//   createCanvas(1280, 720);

//   imageMode(CENTER);

//   background(220);

//   // Bonnie
//   loadImageGroup(
//     bonnieFiles,
//     "FNaF 1 Textures/Jumpscares/Bonnie/",
//     bonnie
//   );

//   // Chica
//   loadImageGroup(
//     chicaFiles,
//     "FNaF 1 Textures/Jumpscares/Chica/",
//     chica
//   );

//   // Foxy
//   loadImageGroup(
//     foxyFiles,
//     "FNaF 1 Textures/Jumpscares/Foxy/",
//     foxy
//   );

//   // Freddy Lights Out!
//   loadImageGroup(
//     freddyLightsFiles,
//     "FNaF 1 Textures/Jumpscares/Freddy/Lights Out!/",
//     freddyLights
//   );

//   // Freddy Peekaboo!
//   loadImageGroup(
//     freddyPeekabooFiles,
//     "FNaF 1 Textures/Jumpscares/Freddy/Peekaboo!/",
//     freddyPeekaboo
//   );
// }


// function draw() {

//   background(220);

//   if (!imagesReady) {

//     fill(0);
//     textAlign(CENTER, CENTER);
//     textSize(30);

//     text(
//       "Loading Images: " + finishedImages + " / " + totalImages,
//       width / 2,
//       height / 2
//     );

//     return;
//   }

//   if (currentBonnie) {

//     image(
//       currentBonnie,
//       width / 2,
//       height / 2,
//       width,
//       height
//     );

//   }
// }



let totalImages = 0;
let finishedImages = 0;
let failedImages = 0;

let imagesReady = false;

let currentPreview = null;



function loadImageGroup(groupName) {

  let group = imageGroups[groupName];

  let folder = group.folder;
  let files = group.files;

  for (let i = 0; i < files.length; i++) {

    let path = folder + files[i] + ".png";

    loadImage(

      path,

      function(img) {

        assets[groupName][i] = img;

        finishedImages++;

        console.log("Loaded:", path);

        checkImages();

      },

      function(error) {

        assets[groupName][i] = null;

        finishedImages++;
        failedImages++;

        console.error("Failed:", path);

        checkImages();

      }

    );

  }

}








function loadAllImages() {

  let groupNames = Object.keys(imageGroups);

  // Calculate total before loading starts

  totalImages = 0;

  for (let name of groupNames) {

    totalImages += imageGroups[name].files.length;

  }

  console.log("Total Images:", totalImages);

  // Load every group

  for (let name of groupNames) {

    loadImageGroup(name);

  }

  // Handle empty image collections

  checkImages();

}







function drawPreview(img) {

  if (!img) {
    return;
  }

  image(
    img,
    width * 0.76,
    height * 0.53,
    620,
    680
  );

}







function checkImages() {

  if (finishedImages >= totalImages && !imagesReady) {

    imagesReady = true;

    console.log("ALL IMAGES FINISHED!");

    console.log("Loaded:", finishedImages - failedImages);

    console.log("Failed:", failedImages);

    // Choose a random Bonnie image for preview

    let availableBonnie = assets.bonnie.filter(Boolean);

    if (availableBonnie.length > 0) {

      currentPreview = random(availableBonnie);

    }

  }
  console.log(
    "Static Full Images:",
    assets.staticFull.filter(Boolean).length
  );
}








function setup() {

  createCanvas(1280, 720);

  imageMode(CENTER);

  background(220);

  loadAllImages();

}









function draw() {

  background(0);

  if (!imagesReady) {
    fill(255);
    textAlign(CENTER, CENTER);
    textSize(30);
    text("Loading Images...", width / 2, height / 2);
    return;
  }

  // 1. Background
  drawMainMenuBackground();

  // 2. Update Freddy animation
  updateFreddyAnimation();

  // 3. Draw Freddy
  drawFreddyAnimation();

  // 4. Update static
  updateStaticAnimation();

  // 5. Draw static
  drawStaticNoise();

  // 6. Draw text last
  drawMenuText();

}



function drawMenuText(){

  fill(255);
  textAlign(LEFT, TOP);

  textSize(42);
  text("Five Nights", 80, 40);
  text("at Freddy's", 80, 90);

  textSize(32);
  text("Continue", 100, 220);
  text("New Game", 100, 280);
}



function updateFreddyAnimation() {

  let availableFreddy = assets.menuFreddy.filter(Boolean);

  if (availableFreddy.length === 0) {
    return;
  }

  // Change image every 500 milliseconds
  if (millis() - freddyTimer > freddySpeed) {

    freddyFrame++;

    // Restart animation after the last image
    if (freddyFrame >= availableFreddy.length) {
      freddyFrame = 0;
    }

    freddyTimer = millis();
  }

}

function drawFreddyAnimation() {

  let availableFreddy = assets.menuFreddy.filter(Boolean);

  if (availableFreddy.length === 0) {
    return;
  }

  // Make sure frame is within the available range
  freddyFrame = freddyFrame % availableFreddy.length;

  // Get current Freddy image
  let freddy = availableFreddy[freddyFrame];

  // Draw Freddy
  if (freddy) {
    drawPreview(freddy);
  }

}


function updateStaticAnimation() {

  let availableStatic = assets.staticFull.filter(Boolean);

  if (availableStatic.length === 0) {
    console.log("NO STATIC IMAGES LOADED!");
    return;
  }

  // Change static image every 80 milliseconds
  if (millis() - staticTimer > 80) {

    staticFrame = random(availableStatic);

    staticTimer = millis();
  }

}




function drawStaticNoise() {

  if (staticFrame) {

    push();

    // Make static more visible
    tint(255, 180);

    image(
      staticFrame,
      width / 2,
      height / 2,
      width,
      height
    );

    pop();

  }

}




function drawMainMenu() {

  background(0);

  // TITLE
  if (assets.menuTitle[0]) {

    image(
      assets.menuTitle[0],
      width * 0.28,
      height * 0.25,
      450,
      250
    );

  }

  // CONTINUE
  if (assets.menuContinue[0]) {

    image(
      assets.menuContinue[0],
      width * 0.28,
      height * 0.55,
      260,
      60
    );

  }

  // NEW GAME
  if (assets.menuNewGame[0]) {

    image(
      assets.menuNewGame[0],
      width * 0.28,
      height * 0.68,
      260,
      60
    );

  }

  // FREDDY ANIMATION
  let availableFreddy = assets.menuFreddy.filter(Boolean);

  if (availableFreddy.length > 0) {

    let freddy = availableFreddy[freddyFrame];

    drawPreview(freddy);

  }

}


function drawMainMenuBackground() {

  background(0);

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


