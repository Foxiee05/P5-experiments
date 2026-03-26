class modelMaker {
  constructor(insertModel, insertTexture, xPos, yPos) {
    this.model = insertModel;
    this.texture = insertTexture;

    this.rotateX = randomInteger(0, 360);
    this.rotateY = randomInteger(0, 360);
    this.rotateZ = randomInteger(0, 360);

    this.targetRotateX = randomInteger(0, 360);
    this.targetRotateY = randomInteger(0, 360);
    this.targetRotateZ = randomInteger(0, 360);

    this.lerpSpeed = 0.07;

    this.xPos = xPos;
    this.yPos = yPos;
    this.zPos = 0;

    this.vel = createVector(0, 0, 0);
    this.currentPos = createVector(xPos, yPos, this.zPos);
    this.speed = randomInteger(1, 5);
  }

  update() {
    this.rotateX = lerp(this.rotateX, this.targetRotateX, this.lerpSpeed);
    this.rotateY = lerp(this.rotateY, this.targetRotateY, this.lerpSpeed);
    this.rotateZ = lerp(this.rotateZ, this.targetRotateZ, this.lerpSpeed);

    this.currentPos.add(this.vel); //adding velocity to the current position every frame

    //slow down the velocity over time till stop
    this.vel.mult(0.99); //friction
    if (this.vel.mag() < 0.1) {
      this.vel.set(0, 0, 0); 
    }
  }

  make(pg){
  pg.push();
  pg.translate(this.currentPos.x, this.currentPos.y, this.currentPos.z);

  pg.rotateY(this.rotateY);
  pg.rotateX(this.rotateX); 
  pg.rotateZ(this.rotateZ);
  pg.scale(3); 

  
  pg.ambientLight(80);
  pg.directionalLight(255, 255, 255, 0, 0, -1);
  pg.directionalLight(255, 255, 255, 0, 0, 1);
  pg.directionalLight(56, 146, 255, 1, 1, 1);
  
  pg.texture(this.texture);
  pg.noStroke();
  pg.model(this.model);
  pg.pop();
  }

  explosion(){
   let directionVector = p5.Vector.random3D(); //create a random 3D vector for direction
   
   directionVector.setMag(randomInteger(50.100)); //speed

   this.vel.lerp(directionVector, this.speed);

 }
  
}
//make a model on a separate canvas and then draw that canvas on the main canvas. This way, you can treat the models as a 2D image on the main canvas.