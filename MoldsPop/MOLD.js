class moldRoots{
 constructor(posx,posy, minsize, maxsize){
   this.vec= createVector(posx,posy);
   this.minsize= minsize;
   this.maxsize=maxsize;
   this.speed=2;
 }
  
  updatePoint(){
    
    this.vec.x = randomInteger(0,1980);
    this.vec.y = randomInteger(0,1080);
    
    //change to this to create the root-like effect
    //this.vec.x = randomInteger(-10,10);
    //this.vec.y = randomInteger(-10,10);
  }
  
  
  //for the gradient circles, I referenced one random user's public work and then rewrote myself to make it match my intention.
  //p5 (n.d.) sketches, pj5s website, accessed 24 March 2026. https://editor.p5js.org/p5/sketches/Color:_Radial_Gradient
  makePoint(){
    push();
    colorMode(HSB);
    
    let dynamicSize = randomInteger(this.minsize,this.maxsize);
    let radius = dynamicSize/2;
    let colorWheel = randomInteger(50,190);
    
    for (let i=dynamicSize; i>0; i--) {
      fill(colorWheel, 80, 70);
      noStroke();
      circle(this.vec.x, this.vec.y, i);
      colorWheel += 2; 
    }
    
    //fill(someColors[randomInteger(0,9)]);
    //noStroke();
    
    //this is for root-like effect
    //drawingContext.shadowBlur = 100;
    //drawingContext.shadowColor = color(0, 94, 255);
    //blendMode(EXCLUSION);
    
    filter(BLUR);
    
    //circle(this.vec.x, this.vec.y, dynamicSize); 
    pop();
  }
} 