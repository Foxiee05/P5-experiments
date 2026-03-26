//this is the result of learning how to use vectors in a Daniel Shiffman's video about vectors in p5js with modifications using methods I learnt from Renick Bell's lessons. 
//The Coding Train (8 March 2020) ‘1.1 What is a Vector? - The Nature of Code’ [video], The Coding Train, YouTube website, accessed 24 March 2026. https://www.youtube.com/watch?v=bKEaK7WNLzM&t=220s

//Other than functions from Renick Bell's lessons, there is no other copy-paste behavior in this code, all are written by myself
//citation daniel

//INIT
let mold;

//RANDOM INTEGER
//This function is created as the result of me following Renick Bell's lesson week 5
//Bell R (n.d.) p5js week 05, Renick Bell website, accessed 24 March 2026. https://renickbell.net/doku.php?id=p5js-week-05
function randomInteger(min, max) {
  return Math.floor(min + (max - min+1) * Math.random());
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

//ARRAYS
someColors = ['SeaGreen', 'ForestGreen', 'Chartreuse', 'DarkOliveGreen', 'LimeGreen', 'MediumSpringGreen', 'PaleGreen', 'LawnGreen', 'OliveDrab', 'SpringGreen']

function setup() {
  createCanvas(1920, 1080);
  mold = new moldRoots(960,540, 1,50);
}

function draw() {
  background(255, 255, 255,2);
  
  //MOLD CREATE
    mold.updatePoint();
    mold.makePoint();
   
}