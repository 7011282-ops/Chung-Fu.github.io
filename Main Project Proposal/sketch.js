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
  pirateCove: [],
  westHall: [],
  foxyRun: [],
  westHallCorner: [],
  supplyCloset: [],
  restrooms: [],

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
  officePower: [],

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


function animationFan(){

  FanCount++;

  if(FanCount >= 3){
    FanFrame++;
    FanCount = 0;
  }

  if(FanFrame >= assets.officeFan.length){
    FanFrame = 0;
  }

  blendMode(SCREEN);

  image(assets.officeFan[FanFrame], 720 + officex, 300, 125, 220);

  blendMode(BLEND);
}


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
    files: [307, 308, 309, 310, 311, 312, 313, 314, 315, 316, 317, 318, 319, 320, 321, 322, 323, 324, 325]
  },

  freddyPeekaboo: {
    folder: "FNaF 1 Textures/Jumpscares/Freddy/Peekaboo!/",
    files: [39, 485, 489, 490, 491, 493, 495, 496, 497, 498, 499, 500, 501, 502, 503, 504, 505, 506, 507, 508, 509, 510, 511, 512, 513, 514, 515, 516, 517, 518]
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
  pirateCove: {
    folder: "FNaF 1 Textures/Locations/Pirate Cove/",
    files: [66, 211, 338, 240, 553]
  },

  westHall: {
    folder: "FNaF 1 Textures/Locations/West Hall/",
    files: [43, 44, 206]
  },

  foxyRun: {
    folder: "FNaF 1 Textures/Locations/West Hall/Foxy Run/",
    files: [241, 244, 245, 246, 247, 248, 250,
      280, 282, 283, 284, 285, 286, 287, 288,
      289, 290, 292, 302, 306, 327, 329, 330,
      331, 332, 333, 334, 335, 336, 337, 340]
  },

  westHallCorner: {
    folder: "FNaF 1 Textures/Locations/W. Hall Corner/",
    files: [0, 188, 478, 479, 540, 571]
  },

  supplyCloset: {
    folder: "FNaF 1 Textures/Locations/Supply Closet/",
    files: [62, 190]
  },

  restrooms: {
    folder: "FNaF 1 Textures/Locations/Restrooms/",
    files: [41, 217, 219, 494]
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
    files: [103, 105, 89, 91, 92, 93, 94, 95, 96, 97, 98, 99, 100, 101, 102, 104]
  },

  officeDoorRight: {
    folder: "FNaF 1 Textures/Office/Door & Lights/R. Door/",
    files: [88, 121, 106, 107, 108, 109, 110, 111, 112, 113, 114, 115, 116, 117, 118, 119]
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

  officePower: {
    folder: "FNaF 1 Textures/Office/Door & Lights/Power/",
    files: [212, 213, 214, 456, 455]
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
    files: [19, 2, 68, 223, 224, 355, 484]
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
let cameraSound_putdown
let cameraturn;
let officeSound;
let doorcloseSound;
let lightSound;
let freddyMusic;
let freddyMusicPlayed = false;
let freddyMusicDuration = 0;
let blackStart = 0;
let powerDownSound;
let jumpscareSound;

// Create the canvas and load images
function setup() {
  createCanvas(1280, 720);
  imageMode(CORNER);

  menuMusic = new Audio("FNaF 1 Textures/sounds/darkness music.wav");
  menuMusic.loop = true;
  menuMusic.volume = 0.5;

  cameraSound = new Audio("FNaF 1 Textures/sounds/blip3.wav");
  cameraSound.volume = 0.5;

  cameraSound_putdown = new Audio("FNaF 1 Textures/sounds/put down.wav");
  cameraSound_putdown.volume = 0.5;

  cameraturn = new Audio("FNaF 1 Textures/sounds/MiniDV_Tape_Eject_1.wav");
  cameraturn.volume = 0.5;

  officeSound = new Audio("FNaF 1 Textures/sounds/Buzz_Fan_Florescent2.wav");
  officeSound.volume = 0.1;
  officeSound.loop = true;

  doorcloseSound = new Audio("FNaF 1 Textures/sounds/SFXBible_12478.wav");
  doorcloseSound.volume = 0.5;

  lightSound = new Audio("FNaF 1 Textures/sounds/BallastHumMedium2.wav");
  lightSound.volume = 0.3;
  lightSound.loop = true;

  freddyMusic = new Audio("FNaF 1 Textures/sounds/music box.wav");
  freddyMusic.volume = 0.5;

  powerDownSound = new Audio("FNaF 1 Textures/sounds/powerdown.wav");
  powerDownSound.volume = 0.5;
  loadAllImages();

  jumpscareSound = new Audio("FNaF 1 Textures/sounds/XSCREAM.wav");
  jumpscareSound.volume = 0.5;
}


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

  else if(gameState === "camera"){
    drawCamera();
  }

  else if(gameState === 'powerOut'){
    drawPowerOutage();
  }

  else if(gameState === 'jumpscare'){
    drawJumpscare(attackingEnemy);
  }

  else if(gameState === 'gameOver'){
    drawGameOver();
  }

  if(gameState === "office" || gameState === "camera" || gameState === "animation"){
    drawbutton();
    updateTime();
    drawTime();
    updateUsage();
    updatePower();
    drawPower();
    drawUsage();
    // only when power reach 0
    if(power === 0){
      PowerOutage();
    }
    else{
      updateBonnie();

      if(gameState !== 'jumpscare'){
        updateChica();
      }
      if(gameState !== 'jumpscare'){
        updateFreddy();
      }
      if(gameState !== 'jumpscare'){
        updateFoxy();
      }
    }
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


let officex = -100;
let horizontal = 0;
let incamera = 'false';


function drawOffice(){

  // Look left
  if(mouseX <= 150){
    officex += 5;
  }

  // Look right
  else if(mouseX >= width-150){
    officex -= 5;
  }

  // Keep the office inside the screen
  officex = constrain(officex, -200, 0);

  // Select the office background
  let office = assets.officeInside[1];

  if(leftLightOn === true){

    if(bonniePosition === 6){
      office = assets.officeInside[3];
    }
    else{
      office = assets.officeInside[0];
    }
  }
  else if(rightLightOn === true){

    if(ChicaPosition === 6){
      office = assets.officeInside[4];
    }
    else{
      office = assets.officeInside[2];
    }
  }

  // Display the enlarged office
  image(office, officex, -56, width+200, 832.5);

  animationDoor();

  animationFan();

  drawDoorButtons();
}


function drawbutton(){
  blendMode(SCREEN);

  image(assets.tinyblackrectangel[0], 350, height*0.9, 500, 72);

  blendMode(BLEND);
}


let power = 100;
let usage = 1;
let lastPowerTime = 0;
let powerOutStart = 0;



let gameHour = 0;
let hourDuration = 5000;
let nightStartTime = 0;


function mousePressed(){
  if(gameState === 'menu'){
    if(isMouseinside(80, 250, 200, 50)){

      // When player click NewGame pause the menuMusic
      menuMusic.pause();
      officeSound.play();
      nightStartTime = millis();
      gameHour = 0;
      power = 100;
      usage = 1;
      lastPowerTime = millis();
      // Bonnie
      bonniePosition = 0;
      bonnieLastMove = millis();
      // Chica
      ChicaPosition = 0;
      //timing for the two characters checks will be staggered
      ChicaLastMove = millis() + 4500; 
      // Freddy
      FreddyPosition = 0;
      FreddyLastMove = millis() + 25000;
      // Foxy
      FoxyPosition = 0;
      FoxyLastMove = millis();


      gameState = 'office';
    }
    else {
      menuMusic.play();
    }
  }

  // Camera 
  else if(gameState === 'office' || gameState === 'camera'){
    if(isMouseinside(350, height*0.9, 500, 72) && incamera === 'false'){
      // Pause all the sound
      cameraturn.pause();
      officeSound.pause();
      // Turn off the both lights
      leftLightOn = false;
      rightLightOn = false;
      updateLightSound();
      // Play the camera sound
      cameraSound.currentTime = 0;
      cameraSound.play();
      // Start the camera animation
      gameState = 'animation';
    }
    // In camera turn off the lights 
    else if(isMouseinside(350, height*0.9, 500, 72) && incamera === 'true'){
      cameraSound.pause();
      cameraturn.pause();
      // leftLightOn = false;
      // rightLightOn = false;
      updateLightSound();
      cameraSound_putdown.currentTime = 0;
      cameraSound_putdown.play();
      gameState = 'animation';
    }
  // Door & light
  else if(gameState === 'office'){
    // Left door
    if(isMouseinside(officex, 320, 80, 65)){
    
      if(doorleft === 'off'){
        doorleft = 'on';
      }
      else{
        doorleft = 'off';
      }
      // Restart the door sound
      doorcloseSound.pause();
      doorcloseSound.currentTime = 0;
      doorcloseSound.play();
    }
    // Left light
    else if(isMouseinside(officex, 395, 80, 65)){
      leftLightOn = !leftLightOn;
      rightLightOn = false;
      updateLightSound();
    }
    // Right door
    else if(isMouseinside(width + 90 + officex, 320, 80, 65)){
  
      if(doorright === 'off'){
        doorright = 'on';
      }
      else{
        doorright = 'off';
      }
      // Restart the door sound
      doorcloseSound.pause();
      doorcloseSound.currentTime = 0;
      doorcloseSound.play();
    }
    // Right light
    else if(isMouseinside(width + 90 + officex, 395, 80, 65)){
      rightLightOn = !rightLightOn;
      leftLightOn = false;
      updateLightSound();
    }
  }
    else if(gameState === 'camera'){

    let mapX = width - 420;
    let mapY = height - 420;

    if(isMouseinside(mapX+149, mapY+40, 60, 40)){//6
      currentCamera = "showStage";
    }

    else if(isMouseinside(mapX+145, mapY+120, 60, 40)){//7
      currentCamera = "diningHall";
    }

    else if(isMouseinside(mapX, mapY+92, 60, 40)){//10
      currentCamera = "backstage";
    }

    else if(isMouseinside(mapX+201, mapY+240, 60, 40)){//5
      currentCamera = "eastHall";
    }

    else if(isMouseinside(mapX+201, mapY+321, 60, 40)){//9
      currentCamera = "eastHallCorner";
    }
    else if(isMouseinside(mapX+60, mapY+155, 60, 40)){//13
      currentCamera = "pirateCove";
    }
    else if(isMouseinside(mapX+110, mapY+270, 60, 40)){//8
      currentCamera = "westHall";
    }
    else if(isMouseinside(mapX+110, mapY+310, 60, 40)){//1
      currentCamera = "westHallCorner";
    }
    else if(isMouseinside(mapX+28, mapY+251, 60, 40)){//4
      currentCamera = "supplyCloset";
    }
    else if(isMouseinside(mapX+311, mapY+235, 60, 40)){//11
      currentCamera = "kitchen";
    }
    else if(isMouseinside(mapX+319, mapY+105, 60, 40)){//12
      currentCamera = "restrooms";
    }
    }
  }
}


function isMouseinside(x, y, w, h){
  return mouseX >= x && mouseX <= x + w && mouseY >= y && mouseY <= y + h;
}


let doorleft = 'off';
let doorright = 'off';


function drawDoorButtons(){

  let leftButton = 0;
  let rightButton = 2;

  if(doorleft === 'off' && leftLightOn === false){
    leftButton = 0;
  }
  else if(doorleft === 'on' && leftLightOn === false){
    leftButton = 1;
  }
  else if(doorleft === 'off' && leftLightOn === true){
    leftButton = 2;
  }
  else{
    leftButton = 3;
  }

  if(doorright === 'off' && rightLightOn === false){
    rightButton = 2;
  }
  else if(doorright === 'on' && rightLightOn === false){
    rightButton = 3;
  }
  else if(doorright === 'off' && rightLightOn === true){
    rightButton = 1;
  }
  else{
    rightButton = 0;
  }

  blendMode(SCREEN);
  image(assets.officeLightLeft[leftButton], officex, 280, 80, 215);
  blendMode(BLEND);

  blendMode(SCREEN);
  image(assets.officeLightRight[rightButton], width + 90 + officex, 280, 80, 215);
  blendMode(BLEND);
}


function updateLightSound(){
  if(leftLightOn === true || rightLightOn === true){
    lightSound.play();
  }
  else{
    lightSound.pause();
    lightSound.currentTime = 0;
  }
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

    cameraturn.currentTime = 0;
    cameraturn.play();
  }
  if(ScreensFrame === 0  && incamera === 'true'){
    gameState = 'office';
    incamera = 'false';

    officeSound.play();
  }
  // else if(ScreensFrame === 0){
  //   gameState = 'office';
  // }
}

let DoorFrameleft = 0;
let DoorCountleft = 0;
let DoorFrameright = 0;
let DoorCountright = 0;


function animationDoor(){
  // Left door animation
  DoorCountleft++;
  if(DoorCountleft >= 1){

    if(doorleft === 'on'){
      DoorFrameleft++;
    }
    else{
      DoorFrameleft--;
    }
    DoorCountleft = 0;
  }
  DoorFrameleft = constrain(DoorFrameleft, 0, 14);
  // Right door animation
  DoorCountright++;

  if(DoorCountright >= 1){

    if(doorright === 'on'){
      DoorFrameright++;
    }
    else{
      DoorFrameright--;
    }
    DoorCountright = 0;
  }
  DoorFrameright = constrain(DoorFrameright, 0, 13);

// Left door blend mode
if(DoorFrameleft >= 6){
  blendMode(BLEND);
}
else{
  blendMode(SCREEN);
}
// Display the left door
image(assets.officeDoorLeft[DoorFrameleft], 75 + officex, 0, 240, 720);
// Right door blend mode
if(DoorFrameright >= 6){
  blendMode(BLEND);
}
else{
  blendMode(SCREEN);
}
// Display the right door
image(assets.officeDoorRight[DoorFrameright], width - 140 + officex, 0, 240, 720);
// Reset blend mode
blendMode(BLEND);
}


// let noiseOn = false;
// let noiseDuration = 0;


let cameraX = 0;
let cameraSpeed = -1;
let currentCamera = "showStage";

function drawCameraButtons(){
  let mapX = width - 420;
  let mapY = height - 420;

  drawCamButton(6, mapX+149, mapY+40, "showStage");
  drawCamButton(7, mapX+145, mapY+120, "diningHall");
  drawCamButton(13, mapX+60, mapY+155, "pirateCove");
  drawCamButton(8, mapX+110, mapY+270, "westHall"); 
  drawCamButton(1, mapX+110, mapY+310, "westHallCorner");
  drawCamButton(4, mapX+28, mapY+251, "supplyCloset");
  drawCamButton(10, mapX, mapY+92, "backstage");
  drawCamButton(5, mapX+201, mapY+240, "eastHall");
  drawCamButton(9, mapX+201, mapY+321, "eastHallCorner");
  drawCamButton(11, mapX+311, mapY+235, "kitchen");  
  drawCamButton(12, mapX+319, mapY+105, "restrooms");      
}


function drawCamButton(img, x, y, location){
  if(currentCamera === location){
    image(assets.CameraAndNight[2], x, y, 60, 40);
  }
  else{
    image(assets.CameraAndNight[3], x, y, 60, 40);
  }
  image(assets.CameraAndNight[img], x+14, y+7, 31, 25);
}


// Display the security camera
function drawCamera(){
  // Move the camera
  cameraX += cameraSpeed;

  if(cameraX >= 0){
    cameraSpeed = -1;
  }

  if(cameraX <= -200){
    cameraSpeed = 1;
  }

  // Select the camera image
  let cameraImage = 0;

  // Show Stage
  if(currentCamera === "showStage"){
    if(FreddyPosition !== 0){
      cameraImage = 6;
    }
    else if(bonniePosition === 0 && ChicaPosition === 0){
      cameraImage = 1;
    }
    else if(bonniePosition !== 0 && ChicaPosition === 0){
      cameraImage = 2;
    }
    else if(bonniePosition === 0 && ChicaPosition !== 0){
      cameraImage = 3;
    }
    else{
      cameraImage = 4;
    }
  }
  // Dining Hall
  else if(currentCamera === "diningHall"){
    if(bonniePosition === 1){
      cameraImage = 1;
    }
    else if(ChicaPosition === 1){
      cameraImage = 3;
    }
    else if(FreddyPosition === 1){
      cameraImage = 5;
    }
  }

  // Bonnie cameras
  else if(currentCamera === "backstage" && bonniePosition === 2){
    cameraImage = 1;
  }
  else if(currentCamera === "westHall" && bonniePosition === 3){
    cameraImage = 2;
  }
  else if(currentCamera === "supplyCloset" && bonniePosition === 4){
    cameraImage = 1;
  }
  else if(currentCamera === "westHallCorner" && bonniePosition === 5){
    cameraImage = 1;
  }

  // Chica cameras
  else if(currentCamera === "restrooms" && ChicaPosition === 2){
    cameraImage = 1;
  }
  else if(currentCamera === "eastHall" && ChicaPosition === 4){
    cameraImage = 1;
  }
  else if(currentCamera === "eastHallCorner" && ChicaPosition === 5){
    cameraImage = 1;
  }

  // Freddy cameras
  else if(currentCamera === "restrooms" && FreddyPosition === 2){
    cameraImage = 3;
  }
  else if(currentCamera === "eastHall" && FreddyPosition === 4){
    cameraImage = 3;
  }
  else if(currentCamera === "eastHallCorner" && (FreddyPosition === 5 || FreddyPosition === 6)){ //Freddy only stay in eastHallCorner including attack
    cameraImage = 4;
  }

  // Display the current camera
  if(assets[currentCamera]){
    image(assets[currentCamera][cameraImage], cameraX, 0, width+200, height);
  }
  else{
    background(0);
  }

  // Display the camera map
  blendMode(SCREEN);

  image(assets.officeMap[0], width-420, height-420, 400, 400);

  blendMode(BLEND);

  drawCameraButtons();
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


function updateTime(){
  gameHour = floor((millis() - nightStartTime) / hourDuration);
  gameHour = constrain(gameHour, 0, 6);
}

function drawTime(){
  blendMode(SCREEN);
  if(gameHour === 0){
    image(assets.Numbers[127], width-145, 20, 30, 38);
    image(assets.Numbers[128], width-115, 20, 30, 38);

  }
  else{
    image(assets.Numbers[126  + gameHour], width - 115, 20, 30, 38);
  }
  image(assets.CameraAndNight[18], width-80, 26, 42, 26);

  blendMode(BLEND);

  fill(255);
  textSize(22);
  textAlign(RIGHT, TOP);
  text("Night 5", width-38, 65);
}


function updateUsage(){
  // Basic power usage
  usage = 1;
  if(doorleft === 'on'){
    usage++;
  }
  if(doorright === 'on'){
    usage++;
  }
  if(leftLightOn === true || rightLightOn === true){
    usage++;
  }
  if(gameState === 'camera' || gameState === 'animation'){
    usage++;
  }
}

function updatePower(){
  let now = millis();
  // The elapsed time
  let elapsed = (now - lastPowerTime) / 1000;
  // Reduce the remaining power
  power -= usage * 0.2 * elapsed;

  power = constrain(power, 0, 100);

  lastPowerTime = now;
}


function drawPower(){
  fill(255);
  noStroke();
  textSize(25);
  textAlign(LEFT, TOP);
  text("Power left: " + ceil(power) + "%", 30, height - 85);
}

function drawUsage(){
  fill(255);
  noStroke();
  textSize(22);
  textAlign(LEFT, TOP);

  text("Usage:", 30, height - 50);

  blendMode(SCREEN);

  image(assets.officePower[usage - 1], 115, height - 53, 103, 32);

  blendMode(BLEND);
}


function PowerOutage(){

  // off all devices
  doorleft = 'off';
  doorright = 'off';
  leftLightOn = false;
  rightLightOn = false;
  incamera = 'false';
  freddyMusicPlayed = false;
  freddyMusicDuration = random(5, 15);
  freddyMusic.currentTime = 0;
  blackStart = 0;

  ScreensFrame = 0;
  ScreensCount = 0;
  usage = 0;
  // pause sound
  officeSound.pause();
  lightSound.pause();
  cameraSound.pause();
  cameraSound_putdown.pause();
  cameraturn.pause();
  doorcloseSound.pause();
  powerDownSound.currentTime = 0;
  powerDownSound.play();

  powerOutStart = millis();
  gameState = 'powerOut';
}



function drawPowerOutage(){
  if(mouseX <= 150){
    officex += 5;
  }
  else if(mouseX >= width -150){
    officex -= 5;
  }
  officex = constrain(officex, -200, 0);

  let office = assets.officeInside[5];
  if(powerDownSound.ended === true){
    if(freddyMusicPlayed === false){
      freddyMusic.play();
      freddyMusicPlayed = true;
    }
    if(floor(millis() / 700) % 2 === 0){
      office = assets.officeInside[6];
    }
  }
  if(freddyMusic.currentTime >= freddyMusicDuration && blackStart === 0){

  freddyMusic.pause();
  blackStart = millis();
  }

  // dark office
  image(office, officex, -56, width + 200, 832);
  animationDoor();
  // timer keep running 
  updateTime();
  drawTime();
  drawPower();
  if(blackStart !== 0){
    background(0);
    if(millis() - blackStart >= 1000){
    startJumpscare("freddyLights");
  }
  }
}


let jumpscareFrame = 0;
let jumpscareCount = 0;
let jumpscareRepeat = 0;
let attackingEnemy = "";

function drawJumpscare(enemy){
  image(assets[enemy][jumpscareFrame], 0, 0, width, height);
  jumpscareCount++;
  if(jumpscareCount >= 5){
    jumpscareFrame++;
    jumpscareCount = 0;
  }
  if(jumpscareFrame >= assets[enemy].length){
    jumpscareFrame = 0;
    jumpscareCount = 0;
    jumpscareRepeat++;
  }
  if(jumpscareRepeat >= 1){
    jumpscareRepeat = 0;
    gameState = 'gameOver';
  }
}


function drawGameOver(){

  image(assets.backstage[3], 0, 0, width, height);

  fill(255);
  textAlign(CENTER, CENTER);
  textSize(60);
  text("Game Over", width/2, height-80);
}



function startJumpscare(enemy){
  attackingEnemy = enemy;
  officeSound.pause();
  lightSound.pause();
  cameraSound.pause();
  cameraSound_putdown.pause();
  cameraturn.pause();
  doorcloseSound.pause();

  jumpscareFrame = 0;
  jumpscareCount = 0;
  jumpscareRepeat = 0;

  jumpscareSound.currentTime = 0;
  jumpscareSound.play();

  gameState = 'jumpscare';
}


// Bonnie AI
// 0 = Show Stage
// 1 = Dining Hall
// 2 = Backstage
// 3 = West Hall
// 4 = Supply Closet
// 5 = West Hall Corner
// 6 = Left Door

let bonniePosition = 0;
let bonnieLastMove = 0;

function updateBonnie(){

  if(millis() - bonnieLastMove >= 5000){
    bonnieLastMove = millis();

    // Random movement
    if(bonniePosition < 6){

      if(random(0, 20) < 10){
        bonniePosition++;
      }
    }

    // Check the left door
    else{
      if(doorleft === 'on'){
        // no bonnie alone image on stage
        if(FreddyPosition === 0){
          bonniePosition = 0;
        }
        else{
          bonniePosition = 2;
        }
      }
      else{
        startJumpscare("bonnie");
      }
    }
    console.log("Bonnie:", bonniePosition);
  }
}


// Chica AI
// 0 = Show Stage
// 1 = Dining Hall
// 2 = Restrooms
// 3 = Kitchen
// 4 = East Hall
// 5 = East Hall Corner
// 6 = Right Door

let ChicaLastMove = 0;
let ChicaPosition = 0;

function updateChica(){

  if(millis() - ChicaLastMove >= 5000){
    ChicaLastMove = millis();

    // Random movement
    if(ChicaPosition < 6){

      if(random(0, 20) < 10){
        ChicaPosition++;
      }
    }

    // Check the right door
    else{
      if(doorright === 'on'){
        if(FreddyPosition === 0){
          // I don't have image of Chica alone on the stage
          ChicaPosition = 0;
        }
        else{
          ChicaPosition = 2;
        }
      }
      else{
        startJumpscare("chica");
      }
    }
    console.log("Chica:", ChicaPosition);
  }
}

// Freddy AI
// 0 = Show Stage
// 1 = Dining Hall
// 2 = Restrooms
// 3 = Kitchen
// 4 = East Hall
// 5 = East Hall Corner
// 6 = Right Door

let FreddyPosition = 0;
let FreddyLastMove = 0;

function updateFreddy(){
  if(millis() - FreddyLastMove >= 7000){
    FreddyLastMove = millis();
    if(FreddyPosition < 6){
      // Freddy leaves stage last
      if(FreddyPosition !== 0 || bonniePosition !== 0 && ChicaPosition !== 0){
        if(random(0, 20) < 5){
          FreddyPosition++;
        }
      }
    }
    else{
      if(doorright === 'off'){
        startJumpscare("freddyPeekaboo");
      }
    }
    console.log("Freddy:", FreddyPosition);
  }
}

// Foxy AI
// 0 = Behind the curtain
// 1 = Peeking out
// 2 = Ready to run
// 3 = Left Pirate Cove

let FoxyPosition = 0;
let FoxyLastMove = 0;

// When player using camera Foxy will stay the same level
function updateFoxy(){
  // Reset the timer while using the cameras
  if(gameState === 'camera'){
    FoxyLastMove = millis();
  }
  else if(gameState === 'office'){
    // If not in the camera every few second Foxy has 30% to move
    if(millis() - FoxyLastMove >= 5000){
      FoxyLastMove = millis();
      if(FoxyPosition < 3){
        if(random(0, 20) < 6){
          FoxyPosition++;
        }
      }
      console.log("Foxy:", FoxyPosition);
    }
  }
}
