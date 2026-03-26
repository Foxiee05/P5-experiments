class makeCloud {
  constructor(insertRandomX, insertRandomY, insertWidthSize, insertHeightSize) {
    this.randomX = insertRandomX;
    this.randomY = insertRandomY;
    this.widthSize = insertWidthSize;
    this.heightSize = insertHeightSize;
    
    //(PERSONAL NOTE): REMEMBER TO INITIALIZE THESE VECTORS INSIDE THE CLASS!! to avoid jittering due to scope problems. If these vectors are initialized outside class, the program will not remember the previous state of them, which mean every time draw() loops, the cloud resets itself to the original value (example:randomX), adds a tiny bit of velocity, and then the function ends and the variable is deleted. On the next frame, it starts at the beginning again (that means to have smooth movement, please init the values/vectors inside class if you have it since it will remember previous state of the shape)
    this.homePos = createVector(this.randomX, this.randomY);
    this.currentPos = createVector(this.randomX, this.randomY);
    this.vel = createVector(0, 0);
    this.threshold = 300;
  }

  update() {
    let mousePos = createVector(mouseX, mouseY); 
    let currentPosToMouse = p5.Vector.dist(this.currentPos, mousePos);

    //calculate away vector (move away of the mouse) when mouse is around the threshold
    if (currentPosToMouse < this.threshold) {
      let awayVector = p5.Vector.sub(this.currentPos, mousePos);
      awayVector.setMag(2);
      this.vel.lerp(awayVector, 0.3);
    }
    //calculate back vector (move back to where it was) when mouse is out of the threshold
    else {
      let backVector = p5.Vector.sub(this.homePos, this.currentPos);
      
      //(PERSONAL NOTE): this is to avoid jittering by make the clouds snap right back to where it was when it is almost there. REMEMBER in p5js, coordinates of the canvas are in pixel. that also means the magnitude of vectors are also in pixels.
      if (backVector.mag() > 1) {
        backVector.setMag(0.5);
        this.vel.lerp(backVector, 0.05);
      }else{
        this.vel.mult(0);
      }
    }
    
    //this is to apply the velocity (responsible for the movement) to the current position of the cloud
    this.currentPos.add(this.vel);
  }

  make() {
    push();

    rectMode(CENTER);

    fill("white");
    noStroke();
    rect(this.currentPos.x, this.currentPos.y, this.widthSize, this.heightSize);

    pop();
  }
}
