//This code is inspired by Daniel Shiffman's lesson on polar coordinates and Patt Vira's lesson on Perlin noise.
//The Coding Train (6 February 2021) ‘3.4 Polar Coordinates - The Nature of Code’ [video], The Coding Train, YouTube website, accessed 24 March 2026. https://www.youtube.com/watch?v=O5wjXoFrau4&t=144s
//Vira P (13 November 2023) ‘Creative Coding Math: Perlin Noise’ [video], Patt Vira, YouTube website, accessed 24 March 2026. https://www.youtube.com/watch?v=XevTlomtG3g

//Other than functions from Renick Bell's lessons, there is no other copy-paste behavior in this code, all are written by myself. Since this is getting harder, I also use Gemini AI for debugging and improvement recommendations, but I did not copy-paste any code from Gemini
//any of the PERSONAL NOTE comments-which are too detailed and seem unnecessary- are for me to understand the code better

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

let BGday = '#B8DFFF';
let BGnight = '#0C1541';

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

function preload() {
  sunIMG = loadImage('sun.svg');
  moonIMG = loadImage('moon.svg');
}

//RANDOM INTEGER
//This function is created as the result of me following Renick Bell's lesson week 5
//Bell R (n.d.) p5js week 05, Renick Bell website, accessed 24 March 2026. https://renickbell.net/doku.php?id=p5js-week-05
function randomInteger(min, max) {
  return Math.floor(min + (max - min + 1) * Math.random());
}

//BUILD ARRAY FUNCTION
//This function is also created as the result of me following Renick Bell's lesson week 5
function buildArray(n, fillFunction) {
  let outputArray = [];
  for (let i = 0; i < n; i++) {
    outputArray.push(fillFunction(i));
  }
  return outputArray;
}

//star positions init
let starPosX = buildArray(30, (i) => randomInteger(0, 1920));
let starPosY = buildArray(30, (i) => randomInteger(0, 1080*2/3));

function setup() {
  createCanvas(1920, 1080);
  imageMode(CENTER);

  //color setup
  colorFarDay = color(farDay);
  colorMidDay = color(midDay);
  colorCloseDay = color(closeDay);
  colorFarNight = color(farNight);
  colorMidNight = color(midNight);
  colorCloseNight = color(closeNight);
  colorBGday = color(BGday);
  colorBGnight = color(BGnight);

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

function draw() {
  //draw sun moon
  currentAngle = lerp(currentAngle, targetAngle, 0.05);

  sunmoonX = centerX + r * cos(currentAngle);
  sunmoonY = centerY + r * sin(currentAngle);
  
  //color switch 
  if (isSun) {
    targetBG = colorBGday;
    targetFarColor = colorFarDay;
    targetMidColor = colorMidDay;
    targetCloseColor = colorCloseDay;
    targetBG = colorBGday;

  } else {
    targetBG = colorBGnight;
    targetFarColor = colorFarNight;
    targetMidColor = colorMidNight;
    targetCloseColor = colorCloseNight;
    targetBG = colorBGnight;
  }

  currentFarColor = lerpColor(currentFarColor || targetFarColor, targetFarColor, 0.05);
  currentMidColor = lerpColor(currentMidColor || targetMidColor, targetMidColor, 0.05);
  currentCloseColor = lerpColor(currentCloseColor || targetCloseColor, targetCloseColor, 0.05);
  currentBG = lerpColor(currentBG || targetBG, targetBG, 0.05);
  //PERSONAL NOTE: || is "or", so when starting the canvas, current colors will be undefined, so it will use the target colors instead as the starting point for lerp.


  background(currentBG);
  //sun/moon switch
  if (isSun) {
    image(sunIMG, sunmoonX, sunmoonY, sunmoonSize, sunmoonSize);
  } else {
    for (let i=0; i<30; i++){
      let starSize = random(1, 7);
      fill('white');
      noStroke();
      ellipse(starPosX[i], starPosY[i], starSize, starSize);
    }

    image(moonIMG, sunmoonX, sunmoonY, sunmoonSize, sunmoonSize);
  }

    // circle tracker
    //circle(centerX, centerY, r*2);

  //draw mountains
  for (let i=0; i<points.length; i++){
    stroke(currentFarColor);
    strokeWeight(2);
    line(i, height, i, points[i]);

    stroke(currentMidColor);
    strokeWeight(2);
    line(i, height, i, points2[i] + lower);

    stroke(currentCloseColor);
    strokeWeight(2);
    line(i, height, i, points3[i] + lower*1.5);
  }
}

function mouseWheel(event) {
  targetAngle -= event.delta * 0.001;
  
  if (targetAngle >= PI/2) {
    targetAngle -= PI*2; //warp back one full circle
    currentAngle -= PI*2; //update current angle to prevent lerp from taking the long way around
    isSun = !isSun; //flip sun/moon state

  } else if (targetAngle < PI/2 - PI*2) {
    targetAngle += PI*2; //warp forward one full circle
    currentAngle += PI*2; 
    isSun = !isSun; //flip sun/moon state
  }
}

