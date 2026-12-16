// Files and Maps
// Chung-Fu
// 12/16/2026
// Loading from file, using Maps, split/spread

let textFile;
let imgFile, rows, cols, colorMap;

async function loadAssets(){
  textFile = await loadStrings("assets/info.txt");
  imgFile = await loadStrings("assets/colorimage.txt");
}


async function setup() { 
  createCanvas(windowWidth, windowHeight);
  await loadAssets();
  noLoop();


  //Construct a Map of Colors
  colorMap = new Map([
    ["b", "black"],
    ["w", color(255)],
    ["r", "red"],
    ["1", "brown"],
    ["p", "purple"]
    


  ]);

  //Determine the # of rows and cols
  rows = imgFile.length;
  cols = imgFile[0].length;
}

function draw() {
  background(220);
  processText();
  drawImage();
}


function drawImage(){
  // read through our text info and
  // construct an image
  let pixelSize = 30;
  for (let y = 0; y < rows; y++){
    let currentRow = imgFile[y];
    for (let x = 0; x < cols; x++){
      let currentkey = currentRow[x];
      if(colorMap.get(currentkey));
      square(x*pixelSize, y*pixelSize, pixelSize);
    }
  }
}

function processText(){
  // look at 3 different ways to split up
  // larger string into words or chars
  // split() and ...spread syntax
  print("SPLIT() into words");
  let splitWords = textFile[0].split(" ");
  print(splitWords);

  print("SPLIT() into characters");
  let splitChars = textFile[1].split("");
  print(splitChars);

  print("SPREAD into chars");
  let spreadChars = [ ...textFile[2] ];
  print(spreadChars);
}
