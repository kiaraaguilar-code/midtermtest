let x = random(width);
let y = random(height);
let d = random(30,100);

let x2 = random(width);
let y2 = random(height);
let d2 = random(30,100);

let xDir = random(-1,1);
let yDir = random(-1,1);

speed = 3;

let r = 242;
let g = 193;
let b = 58;

let angle = 0;
let aSpeed = 5;



function setup() {
  
  // Create a canvas that fills the entire browser window
  createCanvas(windowWidth, windowHeight);

  angleMode(DEGREES);

}




function draw() {
  background(90,100,250,8);

  d = sinMap(10,150);
  r = sinMap(100,150);
  g = sinMap(0,80);
  b = sinMap(0,20);

   r = random(200,255);
  // g = random(255);
  // b = random(255);


  display(r,g,b); 
  keepInCanvas();
  update(speed);

  angle += aSpeed;
}


//////////----------MY FUNCTIONS----//////////

function display(cR, cG, cB){

  push();
  translate(x, y);
  rotate(angle); 
  stroke(255,50);
  fill(cR, cG, cB);
  circle(0, 0, d);
  noStroke();
  fill(cR+30, cG+30, cB+30);
  circle(100, 0, d);
  fill(cR+60, cG+60, cB+60);
  circle(-100, 0, d);
  fill(cR+90, cG+90, cB+90);
  circle(0, 100, d);
  fill(cR+120, cG+120, cB+120);
  circle(0, -100, d);
  pop();
}
  


function keepInCanvas(){

  /// keep inside bounds
  if ((x > width)||(x < 0))
  {
  xDir = -xDir;
  }
  if ((y > height)||(y < 0))
  {
  yDir = -yDir;
  }
}

function update(s){

  x += xDir*s; // x = x + xDir*s; x += 1
  y += yDir*s;

 //xDir = random(-1,1);
 //yDir = random(-1,1);

}

function sinMap(start2,stop2){

  let myMap;

  myMap = map(sin(angle),-1,1,start2,stop2);

  return myMap;
}