//This experiment is inspired by Web Bae's interactive particle system tutorial
//Web Bae (22 May 2023) ‘Picture to Interactive Particle System with p5.js’ [video], Web Bae, YouTube website, accessed 24 March 2026. https://www.youtube.com/watch?v=_gz8FMduwRc


//Other than functions from Renick Bell's lessons, there is no other copy-paste behavior in this code, all are written by myself. Since this is getting harder, I also use Gemini AI for debugging and improvement recommendations, but I did not copy-paste any code from Gemini
//any of the PERSONAL NOTE comments-which are too detailed and seem unnecessary- are for me to understand the code better

//INIT
let cloud = [];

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

//(PERSONAL NOTE): to make the clouds with random locations and size in draw(), instead of applying the randomness inside draw() which will create jittering because each time draw() loops, it will recalculate a new random number, you better store the static random values in arrays to avoid that.
let cloudX = buildArray(10, (i) => randomInteger(10, 1920));
let cloudY = buildArray(10, (i) => randomInteger(10, 1080));

let cloudWidth = buildArray(10, (i) => randomInteger(200, 500));
let cloudHeight = buildArray(10, (i) => randomInteger(50, 200));

function setup() {
  createCanvas(1920, 1080);

  for (let i = 0; i < 10; i++) {
    cloud.push(
      new makeCloud(cloudX[i], cloudY[i], cloudWidth[i], cloudHeight[i])
    );
  }//(PERSONAL NOTE):  this is to create 10 makeClouds in the cloud array, so that later use forEach to draw all the clouds onto canvas
}

function draw() {
  background('skyblue');

  cloud.forEach((c, i) => {
    c.update();
    c.make();
  });
}
