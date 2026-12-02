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

  // Office
  office: [],

  officeDoorLeft: [],
  officeDoorRight: [],

  officeLightLeft: [],
  officeLightRight: [],

  officePower: [],

  officeFan: [],
  officeMonitor: [],

  officeMap: [],
  officeHalloweene: [],

  // Cameras
  cameras: [],

  // UI
  static: [],
  menu: []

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

  
  // =====================================
  // OFFICE IMAGE GROUPS
  // =====================================

  office: {
    folder: "FNaF 1 Textures/Office/Office Inside/",
    files: [58, 126, 127, 225, 227, 304, 305]
  },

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
    files: []
  }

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

  let scale = min(
    width / img.width,
    height / img.height
  );

  let newWidth = img.width * scale;
  let newHeight = img.height * scale;

  image(
    img,
    width / 2,
    height / 2,
    newWidth,
    newHeight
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

}








function setup() {

  createCanvas(1280, 720);

  imageMode(CENTER);

  background(220);

  loadAllImages();

}






function draw() {

  background(220);

  // Loading screen

  if (!imagesReady) {

    fill(0);

    textAlign(CENTER, CENTER);

    textSize(30);

    text(
      "Loading Images: " +
      finishedImages + " / " + totalImages,
      width / 2,
      height / 2
    );

    return;

  }


  // Display Bonnie preview

  if (currentPreview) {

    drawPreview(currentPreview);

  } else {

    fill(0);

    textAlign(CENTER, CENTER);

    textSize(25);

    text(
      "No Preview Available",
      width / 2,
      height / 2
    );

  }


  // Display loading statistics

  fill(255);

  textAlign(LEFT, TOP);

  textSize(16);

  text(
    "Loaded: " + (finishedImages - failedImages) +
    " / " + totalImages,
    20,
    20
  );

  text(
    "Failed: " + failedImages,
    20,
    45
  );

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


