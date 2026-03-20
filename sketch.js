let page = 1;
let move1 = 0.4;
let move2 = 0.6;
let move3 = 0.3;
let move4 = 0.5;
let circleY = [];
let song;

function preload() {
  song = loadSound("happy.mp3");
}

function setup() {
  createCanvas(630, 600);
  textFont("Times New Roman");

  for (let i = 0; i < 300; i++) {circleY[i] = random(height);}
}

function draw() {
  if (page === 1) {Page1();} 
  else if (page === 2) {Page2();} 
  else if (page === 3) {Page3();}
}

// page 1
function Page1() {
  background(255, 220, 230);
  textAlign(CENTER);
  fill(248, 226, 230);
  rect(115, 180, 400, 250);
  stroke(0);
  line(115, 180, 315, 320);
  line(515, 180, 315, 320);
  line(115, 430, 315, 320);
  line(515, 430, 315, 320);
  fill(255, 182, 193);
  triangle(115, 180, 515, 180, 310, 20);
  fill(255, 100, 150);
  textSize(50);
  text("Click to Accept Invitation!", 315, 540);
}

// page 2
function Page2() {
  background(255, 220, 230);
  textAlign(CENTER);
  textFont("Georgia");
  fill("#E91E63");
  textSize(43);
  text("Let's Celebrate Together Sara's", 315, 80);
  textSize(50);
  text("25th Birthday!", 315, 150);
  textSize(24);
  text("Party Date: July 24th", 315, 430);
  text("Party Time: 7:00 PM", 315, 480);
  text("Party Location: Daly City", 315, 530);
  textSize(15);
  fill("black");
  text("Click again for a surprise", 315, 580);

  move1 -= 0.4;
  move2 -= 0.6;
  move3 -= 0.3;
  move4 -= 0.5;

  if (520 + move1 < -50) {move1 = 600;}
  if (540 + move2 < -50) {move2 = 600;}
  if (500 + move3 < -50) {move3 = 600;}
  if (520 + move4 < -50) {move4 = 600;}

  noStroke();
  fill(255, 192, 203, 127);
  ellipse(160, 520 + move1, 70, 80);
  ellipse(320, 520 + move4, 70, 80);
  ellipse(560, 500 + move3, 70, 80);
  fill(255, 0, 0, 127);
  ellipse(80, 540 + move2, 70, 80);
  ellipse(400, 520 + move1, 70, 80);
  fill(128, 0, 128, 127);
  ellipse(240, 500 + move3, 70, 80);
  ellipse(480, 540 + move2, 70, 80);

  stroke(0);
  line(80, 580 + move2, 80, 650 + move2);
  line(160, 560 + move1, 160, 630 + move1);
  line(240, 540 + move3, 240, 610 + move3);
  line(320, 560 + move4, 320, 630 + move4);
  line(400, 560 + move1, 400, 630 + move1);
  line(480, 580 + move2, 480, 650 + move2);
  line(560, 540 + move3, 560, 610 + move3);

  noStroke();
  fill("#E91E63");
  rect(235, 280, 150, 100, 5);
  fill(248, 140, 140);
  rect(235, 270, 150, 15, 5);
  fill(255, 242, 201);
  rect(265, 235, 10, 35, 2);
  rect(305, 235, 10, 35, 2);
  rect(345, 235, 10, 35, 2);
  fill(255, 255, 0);
  ellipse(270, 225, 10, 30);
  ellipse(310, 225, 10, 30);
  ellipse(350, 225, 10, 30);
}

// page 3
function Page3() {
  background(255, 220, 230);
  textAlign(CENTER);

  noStroke();
 for (let i = 0; i < circleY.length; i++) {
  let circleX = (width * i) / circleY.length;

fill(random(150,255), random(100,200), random(150,255));  circle(circleX, circleY[i], 5);

  circleY[i] += 1;
  if (circleY[i] > height) {
    circleY[i] = 0;
  }
}

  fill(255, 80, 120);
  textSize(60);
  text("Happy Birthday Sara!", 315, 200);
  fill(128, 0, 128);
  textSize(28);
  text("Hope to see you all there!", 315, 280);
  textSize(15);
  text("Press R to restart", 315, 580);

  noStroke();
  fill("pink");
  ellipse(160, 480, 70, 80);
  ellipse(320, 450, 70, 80);
  ellipse(560, 450, 70, 80);
  fill("purple");
  ellipse(80, 470, 70, 80);
  ellipse(400, 470, 70, 80);
  fill("rgb(188,15,15)");
  ellipse(240, 450, 70, 80);
  ellipse(480, 500, 70, 80);

  stroke(0);
  line(80, 510, 80, 590);
  line(160, 520, 160, 600);
  line(240, 490, 240, 590);
  line(320, 490, 320, 560);
  line(400, 510, 400, 590);
  line(480, 540, 480, 590);
  line(560, 490, 560, 580);
}

function mousePressed() {if (page === 1) {page = 2;} else if (page === 2) {page = 3;
    song.stop(); song.play();}
}

function keyPressed() {if (key === "r" || key === "R") {page = 1;
song.stop();}
}