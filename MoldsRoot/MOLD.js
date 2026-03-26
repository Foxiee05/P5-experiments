class moldRoots {
  constructor(posx, posy, minsize, maxsize) {
    this.vec = createVector(posx, posy);
    this.minsize = minsize;
    this.maxsize = maxsize;
  }

  updatePoint() {
    this.vec.x += randomInteger(-20, 20);
    this.vec.y += randomInteger(-20, 20);
    this.vec.x = constrain(this.vec.x, 0, width);
    this.vec.y = constrain(this.vec.y, 0, height);
  }

  makePoint() {
    push();

    let dynamicSize = randomInteger(this.minsize, this.maxsize);

    fill(someColors[randomInteger(0, 9)]);
    noStroke();

    drawingContext.shadowBlur = 20;
    drawingContext.shadowColor = color(0, 94, 255);
    //blendMode(EXCLUSION);

    circle(this.vec.x, this.vec.y, dynamicSize);
    pop();
  }
}
