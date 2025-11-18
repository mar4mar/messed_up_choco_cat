let catX = 0, catY = 0, catZ = 0;
let catAngle = 0;
let legSwing = 0;
let moving = false;

function setup() {
  createCanvas(windowWidth, windowHeight, WEBGL);
  angleMode(DEGREES);
}

function draw() {
  background(220);
  orbitControl(); // Allows camera rotation with mouse

  push();
  translate(catX, catY, catZ);
  rotateY(catAngle);
  drawCat();
  pop();

  if (moving) {
    legSwing += 5; // Leg animation speed
  }
  //create prompts the cat asks us, could do a lot of generating other cats of different colors, or groups, or etc. etc. 
  
}

function keyPressed() {
  moving = true;
  if (key === "w") {
    catX += sin(catAngle) * 5;
    catZ += cos(catAngle) * 5;
  } else if (key === "s") {
    catX -= sin(catAngle) * 5;
    catZ -= cos(catAngle) * 5;
  } else if (key === "a") {
    catAngle -= 5;
  } else if (key === "d") {
    catAngle += 5;
  }
}

function keyReleased() {
  moving = false;
}

function drawCat() {
//  push();
  fill(40);

  // Head
  push();
  translate(0, -5, 0);
  scale(1.1, 1, 1.3);
  sphere(24);
  pop();

  // Left ear
  push();
  translate(-12, -28, 5);
  rotateZ(-0.2);
  rotateX(180); //switch to 180
  cone(8, 20);
  pop();

  // Right ear
  push();
  translate(12, -28, 5);
  rotateZ(0.20);
  rotateX(180);
  cone(8, 20);
  pop();

  // Eyes & nose
  push();
  stroke(255); //whites
  translate(-9, -8, 25);
  noFill();
  sphere(6);
  pop();
  
  push();
  stroke(255); //whites
  translate(9, -8, 25);
  noFill();
  sphere(6);
  pop();
  
  push();
  translate(-9, -8, 30);
  sphere(2.5);
  pop();
  
  push();
  translate(9, -8, 30);
  sphere(2.5);
  pop();
  
  push();
  stroke(227, 127, 118); //nose
  translate(0, 5, 27);
  sphere(3);
  pop();

  // Mouth
  push();
  noFill();
  stroke(227, 127, 118);
  translate(0, 5, 25.5);
  beginShape();
  vertex(-5, 5, 0);
  vertex(0, 3, 0);
  vertex(5, 5, 0);
  endShape();
  pop();

  // Body
  push();
  translate(0, 20, 0);
  scale(1.2, 1, 1);
  cylinder(15, 40);
  pop();

  // Tail — anchored to back near legs and angled
  push();
  translate(0, 35, -15); // near bottom back of body
   rotateX(60);      // point backward
  // rotateY(PI/6);       // tilt away from body
  if (moving) {
  rotateZ(sin(legSwing) * 0.2 + PI / 6); // tail swings slightly when walking
  }
  cylinder(2, 19);

  pop();

  // Two legs (animated)
  drawLeg(-10, 50, 0, legSwing);
  drawLeg(10, 50, 0, -legSwing);

  // Arms
  push();
  translate(-22, 20, 0);
  rotateZ(28);
  cylinder(3, 18);
  pop();
  push();
  translate(22, 20, 0);
  rotateZ(-28);
  cylinder(3, 18);
  pop();

   // Left whiskers
  push();
  noFill();
  strokeWeight(1);
  translate(-15, 0, 26);
  line(0, 0, 0, -12, 0, 0);
  line(0, 0, 0, -10, -3, 0);
  line(0, 0, 0, -10, 3, 0);
  pop();

  // Right whiskers
  push();
  noFill();
  strokeWeight(1);
  translate(15, 0, 26);
  line(0, 0, 0, 12, 0, 0);
  line(0, 0, 0, 10, -3, 0);
  line(0, 0, 0, 10, 3, 0);
  pop();
  
//  pop();
}

function drawLeg(x, y, z, swing) {
  push();
  translate(x, y, z);
  rotateZ(sin(swing) * 0.3);
  cylinder(6, 22);
  pop();
}
