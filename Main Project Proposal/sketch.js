// Main Project Proposal
// Chung-Fu Liao
// 11/30/2026

// Extra for Experts:
// - describe what you did to take this project "above and beyond"

// Store all loaded images in a  object.
// Each property contains an array of images.


let assets = {

  // key : Value, (Object)

  // Jumpscare animation images
  bonnie: [],
  chica: [],
  foxy: [],
  freddyLights: [],
  freddyPeekaboo: [],

  // Security camera locations images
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
  officeFan: [],

  // Cameras
  cameras: [],

  // UI
  static: [],

  // Main Menu images
  menuTitle: [],
  menuContinue: [],
  menuNewGame: [],
  menuFreddy: [],

  // Static Effects images
  staticFull: [],
  staticDivided: [],

  // tinyblackrectangle
  tinyblackrectangel: [],

  showStage: [],
};





// Fan animation
let FanFrame = 0;
let FanTimer = 0;
let FanCount = 0;

// Static animation
let staticFrame = null;
let staticTimer = 0;
let staticSpeed = 100;

// Audio
let menuMusic;


// Store image paths and file numbers using nested objects.
let imageGroups = {

  // Bonnie image group
  bonnie: {
    // Folder path containing Bonnie's images
    folder: "FNaF 1 Textures/Jumpscares/Bonnie/",
    // Array containing the image file numbers
    files: [291, 293, 294, 295, 296, 297, 298, 299, 300, 301, 303]
  },

  chica: {
    folder: "FNaF 1 Textures/Jumpscares/Chica/",
    files: [65, 69, 216, 228, 229, 230, 231, 232, 233, 234, 235, 236, 237, 239, 279, 281]
  },

  foxy: {
    folder: "FNaF 1 Textures/Jumpscares/Foxy/",
    files: [242, 243, 396, 397, 398, 399, 400, 401, 402, 403, 404, 405, 406, 407, 408, 409, 410, 411, 412, 413, 415]
  },

  freddyLights: {
    folder: "FNaF 1 Textures/Jumpscares/Freddy/Lights Out!/",
    files: [307, 308, 309, 310, 311, 312, 313, 314, 315, 316, 317, 318, 319, 320, 321, 322, 323, 324, 325, 326, 348]
  },

  freddyPeekaboo: {
    folder: "FNaF 1 Textures/Jumpscares/Freddy/Peekaboo!/",
    files: [39, 485, 489, 490, 491, 493, 495, 496, 497, 498, 499, 500, 501, 502, 503, 504, 505, 506, 507, 508, 509, 510, 511, 512, 513, 514, 515, 516, 517, 518, 519, 521]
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

  // Office Inside #126 common #58 leftleighton #127 rightleighton
  officeInside: {
    folder: "FNaF 1 Textures/Office/Office Inside/",
    files: [58, 126, 127, 225, 227, 304, 305]
  },

  officeOther: {
    folder: "FNaF 1 Textures/Office/Other/",
    files: [210, 522, 523, 539, 573]
  },

  officeFan: {
    folder: "FNaF 1 Textures/Office/Fan/",
    files: [57, 59, 60]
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

  // Tiny black rectangel
  tinyblackrectangel:{
    folder: "FNaF 1 Textures/Other/",
    files: [420]
  },

  showStage: {
    folder: "FNaF 1 Textures/Locations/Show Stage/",
    files: [19]
  },
};




// Image loading variables
let totalImages = 0;
let finishedImages = 0;
let failedImages = 0;
let imagesReady = false;


// Game state
let gameState = "loading";


// Light on or off
let leftLightOn = false;
let rightLightOn = false;





// Load all images from one image group
async function loadImageGroup(groupName) {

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

        checkImages();
      },

      function(error) {
        assets[groupName][i] = null;
        finishedImages++;
        failedImages++;

        console.log("Failed:", path);

        checkImages();
      }
    );
  }
}




// Load every image group
function loadAllImages() {

  let groupNames = Object.keys(imageGroups);

  // Count the total number of images
  for (let name of groupNames) {
    totalImages += imageGroups[name].files.length;
  }

  // Load each image group
  for (let name of groupNames) {
    loadImageGroup(name);
  }

  checkImages();
}





// Check if all images have finished loading
function checkImages() {

  if (finishedImages === totalImages) {

    imagesReady = true;
    gameState = "menu";


    console.log("Loaded:", finishedImages - failedImages);
    console.log("Failed:", failedImages);
  }
}



let cameraSound;



// Create the canvas and load images
function setup() {
  createCanvas(1280, 720);
  imageMode(CORNER);

  menuMusic = new Audio("FNaF 1 Textures/sounds/darkness music.wav");
  menuMusic.loop = true;
  menuMusic.volume = 0.5;

  cameraSound = new Audio("FNaF 1 Textures/sounds/blip3.wav");
  cameraSound.volume = 0.5;

  loadAllImages();
}





// Main game loop
// Main game loop
function draw() {
  background(0);

  if(gameState === "loading"){
    drawLoadingScreen();
  }

  else if(gameState === "menu"){
    drawMainMenu();
  }

  else if(gameState === "office"){
    drawOffice();
  }

  else if(gameState === "animation"){
    animationcram();
  }

  // Display the security camera
  else if(gameState === "camera"){
    drawCamera();
  }

  // Keep the camera button visible
  if(gameState === "office" ||
     gameState === "camera" ||
     gameState === "animation"){

    drawbutton();
  }
}



// Display the image loading progress
function drawLoadingScreen() {

  fill(255);
  textSize(30);
  textAlign(CENTER, CENTER);

  text("Loading Images...", width / 2, height / 2);

  text(
    finishedImages + " / " + totalImages,
    width / 2,
    height / 2 + 50
  );
}



// Freddy animation
let freddyFrame = 0;
let freddyCount = 0;


let noiseFrame = 0;
let noiseCount = 0;

// Display the main menu
function drawMainMenu() {

  // Freddy animation
  image(assets.menuFreddy[freddyFrame], 0, 0, width, height);

  freddyCount++;

  if(freddyCount >= 30){
    freddyFrame++;
    freddyCount = 0;
  }

  if(freddyFrame >= assets.menuFreddy.length){
    freddyFrame = 0;
  }

  // Display menu text
  fill(255);
  textAlign(LEFT, TOP);

  textSize(45);
  text("Five Nights at Freddy's", 80, 80);

  textSize(32);
  text("New Game", 80, 250);

  if(isMouseinside(80, 250, 200, 50)){
    text(">>", 25, 250);
  }
}





  // // Noise animation
  // blendMode(SCREEN);

  // image(assets.staticFull[noiseFrame], 0, 0, width, height);

  // blendMode(BLEND);

  // noiseCount++;

  // if(noiseCount >= 5){
  //   noiseFrame++;
  //   noiseCount = 0;
  // }

  // if(noiseFrame >= assets.staticFull.length){
  //   noiseFrame = 0;
  // }





let officex = 0;
let horizontal = 0;
let incamera = 'false';

function drawOffice(){

  let office = assets.officeInside[1];

  
  if(mouseX <= 150){
    officex += 5;
    if(officex >= 100){
      officex = 100;
    }
  }

  else if(mouseX >= width-150){
    officex -= 5;
    if(officex <= -100){
      officex = -100;
    }
  }
  else {
    if(officex < 0){
      officex += 5;
      if(officex >= 0){
        officex = 0;
      }
    }
    else{
      officex -= 5;
      if(officex <= 0){
        officex = 0;
      }
    }
  }

  


  if(leftLightOn === false && rightLightOn === false){
    image(office, officex, 0, width, height);
    
  }


}



function mousePressed(){
  if(gameState === 'menu'){

    if(isMouseinside(80, 250, 200, 50)){

      // When player click NewGame pause the menuMusic
      menuMusic.pause();
      gameState = 'office';
      // menuMusic = new Audio("FNaF 1 Textures/sounds/ColdPresc B.wav");     
    }
    else {
      // If player are not click NewGame play the menuMusic
      menuMusic.play();
    }
  }

  else if(gameState === 'office' || gameState === 'camera'){

    if(isMouseinside(350, height*0.9, 500, 72)){

      // Play the camera sound
      cameraSound.currentTime = 0;
      cameraSound.play();

      // Start the camera animation
      gameState = 'animation';
    }
  }
  // if(gameState === 'office'){
  //   if(isMouseinside(width*0.35, height*0.9, 500, 100)){

  //     console.log('666');
  //     gameState = 'animation';
  //   }
  // }
}




function isMouseinside(x, y, w, h){
  return mouseX >= x && mouseX <= x + w && mouseY >= y && mouseY <= y + h;
}



function drawbutton(){
  image(assets.tinyblackrectangel[0], 350, height*0.9, 500, 72);
}



let cramCount = 0;
let cramFrame = 0;
let startTime = 0;







// Freddy animation
let ScreensFrame = 0;
let ScreensCount = 0;



function animationcram(){
  console.log(ScreensFrame, ScreensCount, incamera);
  if(incamera === 'false'){
    image(assets.officeMonitor[ScreensFrame], 0, 0, width, height);
    ScreensCount ++;
    if(ScreensCount >= 3){
      ScreensFrame ++;
      ScreensCount = 0;
    }

    if(ScreensFrame >= assets.officeMonitor.length){
      ScreensFrame = 7;
    }
  }
  else if(incamera === 'true'){
    image(assets.officeMonitor[ScreensFrame], 0, 0, width, height);
    ScreensCount ++;
    if(ScreensCount >= 3){
      ScreensFrame --;
      ScreensCount = 0;
    }

    if(ScreensFrame <= 0){
      ScreensFrame = 0;
    }
  }

  if(ScreensFrame === 8){
    gameState = 'camera';
    incamera = 'true';
    ScreensFrame = 7;
  }
  if(ScreensFrame === 0  && incamera === 'true'){
    gameState = 'office';
    incamera = 'false';
  }
  // else if(ScreensFrame === 0){
  //   gameState = 'office';
  // }
}



let noiseOn = false;
let noiseDuration = 0;


// Display the security camera
function drawCamera(){

  // Display the show stage
  image(assets.showStage[0], 0, 0, width, height);

  // Display noise when animatronics move
  if(noiseOn === true){

    drawNoise();
    noiseDuration++;

    if(noiseDuration >= 60){
      noiseOn = false;
      noiseDuration = 0;
    }
  }
}




function drawNoise(){

  image(assets.staticFull[noiseFrame], 0, 0, width, height);
  noiseCount ++;
  if(noiseCount >= 5){
    noiseFrame ++;
    noiseCount = 0;
  }
  if(noiseFrame >= assets.staticFull.length){
    noiseFrame = 0;
  }
}
// function animationcram(){
//   let n = millis();
//   let b = 0;
//   for(b = 0; b < 9;){
//     image(assets.officeMonitor[2], 0, 0, width, height);
//     // console.log('work');
//   }
// }











// function animationcram(){
//   if(incamera === 'false'){
//     for(let i = 0; i < 9; i++){
//       image(assets.officeMonitor[i], 0, 0, width, height);
//       if(millis() - startTime >= 1000){
//         startTime = millis();
//         console.log('777');
//       }
//     }
//   }
//   else{
//     for(let i = 9; i > 0; i--){
//       image(assets.officeMonitor[i], 0, 0, width, height);
//       for(let x = speed; x >= 1000; x++){
//         frameRate(30);
//         let deltaX = speed * deltaTime;
//         x += deltaX;
//         console.log('workking2');
//       }
//       x = 0;
//     }
//   }
// }



// function drawnothing(){
//   console.log('nothing');
// }