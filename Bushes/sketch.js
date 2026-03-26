//Other than functions from Renick Bell's lessons, there is no other copy-paste behavior in this code, all are written by myself. Since this is getting harder, I also use Gemini AI for debugging and improvement recommendations, but I did not copy-paste any code from Gemini
//any of the PERSONAL NOTE comments-which are too detailed and seem unnecessary- are for me to understand the code better
//I named horse because I used a horse model from my previous course but I replaced it with another model to make it look more like bushes.

//INIT
let horseModel;
let horseTexture;
let BG;

let bufferGraphics;
let newHorse = [];

//RANDOM INTEGER
//This function is created as the result of me following Renick Bell's lesson week 5
//Bell R (n.d.) p5js week 05, Renick Bell website, accessed 24 March 2026. https://renickbell.net/doku.php?id=p5js-week-05
function randomInteger(min, max) {
  return Math.floor(min + (max - min) * Math.random());
}

//ARRAY MAKER
//This function is also created as the result of me following Renick Bell's lesson week 5
function makeArray(amount, fillFunction) {
  let outputArray = [];
  for (let i = 0; i < amount; i++) {
    outputArray.push(fillFunction(i));
  }
  return outputArray;
}

//random position of the horse
let horseXPos = makeArray(20, () => randomInteger(-1920/2, 1920/2));
let horseYPos = makeArray(20, () => randomInteger(-1080/2, 1080/2));  


function preload(){
  horseModel = loadModel('horse.obj', true);
  horseTexture = loadImage('TEXTUREhorse.png')
  BG = loadImage('BG.jpg');
}

function setup() {
  createCanvas(1920,1080);
  noSmooth();
  angleMode(DEGREES);

  //make buffer graphics for the model
  bufferGraphics = createGraphics(1920,1080, WEBGL);

  //push 20 models into the newHorse array
  for (let i = 0; i < horseXPos.length; i++) {
  newHorse.push(new modelMaker(horseModel, horseTexture, horseXPos[i], horseYPos[i]));
  }

  bufferGraphics.angleMode(DEGREES);
  //bufferGraphics.perspective(0.2, 1.5, 600, 1200);
}


function draw() {
  background(BG);
 
  //make Horse
  bufferGraphics.clear(); //clear the buffer graphics before loop to the new frame

  newHorse.forEach ((horse) => {
  horse.update();
  horse.make(bufferGraphics);
  }); 

  //draw the buffer graphics as an image on the main canvas
    image(bufferGraphics, 0,0, 1920,1080)
} 


//(PERSONAL NOTE): mouseWheel is a type of event listener that is only triggered when the mouse wheel is scrolled. That means when the event is triggered, it calculates the event first and then the back to the draw loop
function mouseWheel(){
     newHorse.forEach((horse) => {
       horse.targetRotateX += random(-180,180);
       horse.targetRotateY += random(-180,180);
       horse.targetRotateZ += random(-180,180);
     }); // for each horse in the newHorse array, add apply random rotation
    }


function mousePressed(){
 newHorse.forEach((horse) => {
       horse.explosion();
     }); // for each horse in the newHorse array, apply explosion
}