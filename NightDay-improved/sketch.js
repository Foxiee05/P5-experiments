//This code is inspired by Daniel Shiffman's lesson on polar coordinates and Patt Vira's lesson on Perlin noise.
//The Coding Train (6 February 2021) ‘3.4 Polar Coordinates - The Nature of Code’ [video], The Coding Train, YouTube website, accessed 24 March 2026. https://www.youtube.com/watch?v=O5wjXoFrau4&t=144s
//Vira P (13 November 2023) ‘Creative Coding Math: Perlin Noise’ [video], Patt Vira, YouTube website, accessed 24 March 2026. https://www.youtube.com/watch?v=XevTlomtG3g

//This code did have some AI generated calculations and suggestions, but I have modified the code and added my own comments to make sure I understand the code.


//*************************
//    INITIALIZATION
//*************************

//mountains init
let points = [];
let points2 = [];
let points3 = [];
let increment = 0.001;
let offset1 = 0; //determines sample location in noise field
let offset2 = 10000; 
let lower = 100

let farDay = '#AFCFCD';
let midDay = '#9B9E49';
let closeDay = '#576206';
let farNight = '#7396D8';
let midNight = '#2E655C';
let closeNight = '#0E2C37';
let targetFarColor;
let targetMidColor;
let targetCloseColor;
let currentFarColor;
let currentMidColor;
let currentCloseColor;
let targetBG;
let currentBG;

let scroll1 = 0; // Speed for far mountains
let scroll2 = 0; // Speed for mid mountains
let scroll3 = 0; // Speed for close mountains

// Updated gradient colors
let BGdayTop = '#71BFFF';
let BGdayBottom = '#C2E3FF';
let BGnightTop = '#010410';
let BGnightBottom = '#122496';

let currentTop, currentBottom;

//sun moon init
let centerX = 1920/2;
let centerY = 1080/1.5;
let sunmoonX;
let sunmoonY;
let sunmoonSize = 300;
let r = 630; 
let currentAngle;
let targetAngle;
let isSun = true;

let sunIMG;
let moonIMG;

// Mold system init
let someColors = ['SeaGreen', 'ForestGreen', 'Chartreuse', 'DarkOliveGreen', 'LimeGreen', 'MediumSpringGreen', 'PaleGreen', 'LawnGreen', 'OliveDrab', 'SpringGreen'];
let moldCollection = [];
let moldBuffer; // Buffer for trails

// Tree assets init
let treeFarDay, treeMidDay, treeNearDay;
let treeFarNight, treeMidNight, treeNearNight;

// Building assets and storage init
let bFarDay = [], bMidDay = [], bNearDay = [];
let bFarNight = [], bMidNight = [], bNearNight = [];
let farBuildings = [], midBuildings = [], nearBuildings = [];
let spawnRate = 120;

//star positions init
let starPosX = buildArray(30, (i) => randomInteger(0, 1920));
let starPosY = buildArray(30, (i) => randomInteger(0, 1080*2/3));


//*************************
//    PRELOAD
//*************************
function preload() {
  sunIMG = loadImage('sun.svg');
  moonIMG = loadImage('moon.svg');

  // Load tree
  treeFarDay = loadImage('trees-day-far.svg');
  treeMidDay = loadImage('trees-day-mid.svg');
  treeNearDay = loadImage('trees-day-near.svg');
  treeFarNight = loadImage('trees-night-far.svg');
  treeMidNight = loadImage('trees-night-mid.svg');
  treeNearNight = loadImage('trees-night-near.svg');

  // Load building
  bFarDay = [loadImage('building-day-far1.svg'), loadImage('building-day-far2.svg')];
  bMidDay = [loadImage('building-day-mid1.svg'), loadImage('building-day-mid2.svg')];
  bNearDay = [loadImage('building-day-near.svg'), loadImage('building-day-near2.svg')];
  bFarNight = [loadImage('building-night-far1.svg'), loadImage('building-night-far2.svg')];
  bMidNight = [loadImage('building-night-mid1.svg'), loadImage('building-night-mid2.svg')];
  bNearNight = [loadImage('building-night-near.svg'), loadImage('building-night-near2.svg')];
}


//*************************
//    SETUP
//*************************
function setup() {
  createCanvas(1920, 1080);
  
  //  mold buffer init
  moldBuffer = createGraphics(1920, 1080);
  moldBuffer.clear(); // Start transparent

  imageMode(CENTER);

  //color setup
  colorFarDay = color(farDay);
  colorMidDay = color(midDay);
  colorCloseDay = color(closeDay);
  colorFarNight = color(farNight);
  colorMidNight = color(midNight);
  colorCloseNight = color(closeNight);
  
  // Gradient init
  currentTop = color(BGdayTop);
  currentBottom = color(BGdayBottom);

  // Initialize current colors to prevent lerp errors on frame 1
  currentFarColor = colorFarDay;
  currentMidColor = colorMidDay;
  currentCloseColor = colorCloseDay;

  //sun moon setup
  currentAngle = -PI/3;
  targetAngle = -PI/3;

  //mountains setup
  noiseDetail(3, 0.7); //octaves, falloff
  for (let i=0; i<width; i++){
    points.push(map(noise(offset1), 0, 1, 0, height));
    points2.push(map(noise(offset2), 0, 1, 0, height));
    points3.push(map(noise(offset1, offset2), 0, 1, 0, height));

    offset1 += increment;
    offset2 += increment;
  }
}


//*************************
//    DRAW
//*************************
function draw() {
  //draw sun moon
  currentAngle = lerp(currentAngle, targetAngle, 0.05);

  sunmoonX = centerX + r * cos(currentAngle);
  sunmoonY = centerY + r * sin(currentAngle);
  
  //color switch 
  let targetTop, targetBottom;
  if (isSun) {
    targetTop = color(BGdayTop);
    targetBottom = color(BGdayBottom);
    targetFarColor = colorFarDay;
    targetMidColor = colorMidDay;
    targetCloseColor = colorCloseDay;
  } else {
    targetTop = color(BGnightTop);
    targetBottom = color(BGnightBottom);
    targetFarColor = colorFarNight;
    targetMidColor = colorMidNight;
    targetCloseColor = colorCloseNight;
  }

  currentFarColor = lerpColor(currentFarColor || targetFarColor, targetFarColor, 0.05);
  currentMidColor = lerpColor(currentMidColor || targetMidColor, targetMidColor, 0.05);
  currentCloseColor = lerpColor(currentCloseColor || targetCloseColor, targetCloseColor, 0.05);
  currentTop = lerpColor(currentTop, targetTop, 0.05);
  currentBottom = lerpColor(currentBottom, targetBottom, 0.05);

  //Gradient Background
  //PESONAL NOTE: P5JS does not have built-in gradient functions, so I hace to create vertical gradient by lerping colors for each horizontal line.
  blendMode(BLEND);
  for (let y = 0; y <= height; y++) {
    let inter = map(y, 0, height, 0, 1);
    let c = lerpColor(currentTop, currentBottom, inter);
    stroke(c);
    line(0, y, width, y);
  }

  //sun/moon switch
  if (isSun) {
    image(sunIMG, sunmoonX, sunmoonY, sunmoonSize, sunmoonSize);
  } else {
    for (let i=0; i<30; i++){
      // Twinkle
      let twinkle = noise(frameCount * 0.05, i * 100);
      let starSize = map(twinkle, 0, 1, 1, 8);
      fill(255, 255, 255, map(twinkle, 0, 1, 150, 255));
      noStroke();
      ellipse(starPosX[i], starPosY[i], starSize, starSize);
    }

    image(moonIMG, sunmoonX, sunmoonY, sunmoonSize, sunmoonSize);
  }

  // Handle building spawning
  if (frameCount % floor(max(spawnRate, 2)) === 0) {
    spawnBuilding(randomInteger(0,3));
    if (spawnRate > 2) {
       spawnRate *= 0.99; // building spawn delay shortens
    }
  }

  //draw mountains
  // because of the deadline, I have to use Gemini AI to help me calculate some of the values like height condition and tree placement

  // Layer 1: Far
  for (let x = 0; x < width; x++) {
    let y1 = map(noise(offset1 + (x * increment) + scroll1), 0, 1, 0, height);
    stroke(currentFarColor);
    strokeWeight(2);
    line(x, height, x, y1);

    let worldX = x + (scroll1 / increment);
    if (y1 <= height / 2 && Math.floor(worldX) % 70 === 0) {
        drawSingleTree(0, x, y1 + 10);
    }
  }
  drawBuildings(0, scroll1);

  // Layer 2: Mid
  for (let x = 0; x < width; x++) {
    let y2 = map(noise(offset2 + (x * increment) + scroll2), 0, 1, 0, height) + lower;
    stroke(currentMidColor);
    strokeWeight(2);
    line(x, height, x, y2);

    let worldX = x + (scroll2 / increment);
    if (y2 <= height / 2 && Math.floor(worldX) % 90 === 0) {
        drawSingleTree(1, x, y2 + 10);
    }
  }
  drawBuildings(1, scroll2);

  // Layer 3: Near
  for (let x = 0; x < width; x++) {
    let y3 = map(noise(offset1 + (x * increment) + scroll3, offset2 + (x * increment) + scroll3), 0, 1, 0, height) + lower * 1.5;
    stroke(currentCloseColor);
    strokeWeight(2);
    line(x, height, x, y3);

    let worldX = x + (scroll3 / increment);
    if (y3 <= height / 2 && Math.floor(worldX) % 110 === 0) {
        drawSingleTree(2, x, y3 + 10);
    }
  }
  drawBuildings(2, scroll3);



  // MOLD OVERLAY
  let totalBuildings = farBuildings.length + midBuildings.length + nearBuildings.length;
  
  if (totalBuildings >= 10) {
    // Spawns from the center
    if (frameCount % 3 === 0) {
      moldCollection.push(new moldRoots(width/2, height/2, 10, 60));
    }
    
    // mold update
    for (let m of moldCollection) {
      m.updatePoint();
      m.makePoint();
    }

    // Display the buffer on the main canvas 
    blendMode(DARKEST);
    image(moldBuffer, width/2, height/2); 
    blendMode(BLEND);
  } else {
    moldCollection = []; 
    moldBuffer.clear(); // Clear the trails when buildings drop below 10
  }

  scroll1 += 0.002; 
  scroll2 += 0.005;
  scroll3 += 0.01;


  //Instruction text
  textSize(30);
  textFont('monospace');
  fill('white');
  text('Click to avoid excessive urbanization', 100, height - 50 );
  text ('Scroll to change day/night', width - 550, height - 50);
}



//*************************
//    EVENT LISTENERS
//*************************


//Buildings remover
function mousePressed() {
  // Removes 15 buildings
  for (let i = 0; i < 15; i++) {
    if (farBuildings.length > 0) farBuildings.shift();
    if (midBuildings.length > 0) midBuildings.shift();
    if (nearBuildings.length > 0) nearBuildings.shift();
  }
}

//day-night switch
function mouseWheel(event) {
  targetAngle -= event.delta * 0.001;
  
  if (targetAngle >= PI/2) {
    targetAngle -= PI*2; //warp back one full circle
    currentAngle -= PI*2; //update current angle to prevent lerp from taking the long way around
    isSun = !isSun;  //flip sun/moon state

  } else if (targetAngle < PI/2 - PI*2) {
    targetAngle += PI*2; //warp forward one full circle
    currentAngle += PI*2; 
    isSun = !isSun; 
  }
}