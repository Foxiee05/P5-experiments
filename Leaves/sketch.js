//INIT
let pixelSize = 20;

//ARRAY MAKER
//This function is created as the result of me following Renick Bell's lesson week 5
//Bell R (n.d.) p5js week 05, Renick Bell website, accessed 24 March 2026. https://renickbell.net/doku.php?id=p5js-week-05
function makeArray(amount, fillFunction) {
  let outputArray = [];
  for (let i = 0; i < amount; i++) {
    outputArray.push(fillFunction(i));
  }
  return outputArray;
}
 
//RANDOM INTEGER
//This function is also created as the result of me following Renick Bell's lesson week 5
function randomInteger(min, max) {
  return Math.floor(min + (max - min) * Math.random());
}

// COLOR (someNumbers) AND POSITION (somePos) ARRAYS
let someReds = makeArray(100, (i) => randomInteger(150, 255));
let someGreens = makeArray(100, (i) => randomInteger(100, 255));
let someBlues = makeArray(14, (i) => randomInteger(0, 50));
let somePosx = makeArray(100, (i) => randomInteger(0, 1920));
let somePosy = makeArray(100, (i) => randomInteger(0, 1080));

//console.log(someNumbers);

function setup() {
  createCanvas(1920, 1080);
  frameRate(10);
  /*hello("students")*/
  //hello("students");
  
  anotherCanvas = createGraphics(1920,1080);
}


//MAKING LEAVES
function randomShapes(pg) {
  pg.drawingContext.shadowBlur = 1000;
  pg.drawingContext.shadowColor = pg.color(79, 62, 0);
  pg.fill(someReds[randomInteger(0, 100)], someGreens[randomInteger(0, 100)], someBlues[randomInteger(0, 14)]);
  //pg.noStroke();
  //pg.filter(BLUR);
  pg.blendMode(DIFFERENCE);
  pg.beginShape();
  pg.curveVertex(somePosx[randomInteger(0, 100)]+ mouseX- 300, somePosy[randomInteger(0, 100)]+ mouseY - 250);
  pg.curveVertex(somePosx[randomInteger(0, 100)]+ mouseX- 300, somePosy[randomInteger(0, 100)]+ mouseY- 250);
  pg.curveVertex(somePosx[randomInteger(0, 100)]+ mouseX- 300, somePosy[randomInteger(0, 100)]+ mouseY-250);
  pg.curveVertex(somePosx[randomInteger(0, 100)]+ mouseX- 300, somePosy[randomInteger(0, 100)]+ mouseY- 250);
  pg.endShape(CLOSE);
} 



function draw() {
  background(0);
  
  //pg
  anotherCanvas.background(0,0,0,20);
  randomShapes(anotherCanvas);
  
  
  //mosaic fx
  //I learned how to create a pixelate effect using .get from Patt Vira's tutorial on youtube. I do not do the effect exactly like her because what she does is more advanced, but I used the same method to create a mosaic effect.
  //Vira P (11 February 2025) ‘p5.js Coding Tutorial | Image Manipulation - Pixelated Techniques’ [video], Patt Vira, YouTube website, accessed 24 March 2026. https://www.youtube.com/watch?v=FIvHnnOJ-7o

  for ( let y=0; y<height; y +=pixelSize-5){
    for (let x=0; x<width; x +=pixelSize-5){
      let pix = anotherCanvas.get(x,y);
      fill(pix);
      noStroke();
      //rect(x,y,pixelSize,pixelSize);
      circle(x+10,y+10,pixelSize);
  }
      }
}
