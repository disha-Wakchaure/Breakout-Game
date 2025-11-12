// let canvas=document.getElementById('game'),
// ctx=canvas.getContext('2d'),
// ballRadius=9,
// x=canvas.width / (Math.floor(Math.random() * Math.rangom()
// * 10)+3),
// y=canvas.height - 40,
// dx=2,
// dy=-2;
// //Draw paddle
// let paddleHeight=15;
// paddleWidth=72;
// function drawPaddle(){
//     ctx.beginPath();
//     ctx.roundRect(paddleX,canvas.height - paddleHeight,paddleWidth,paddleHeight,30);
//     ctx.fillStyle='#333';
//     ctx.fill();
//     ctx.closePath();
// }
// //paddle start position
// let paddleX=(canvas.width - paddleWidth)/2;
// document.addEventListener("mousemove",mouseMoveHandler,false);
// function mouseMoveHandler(){
//     var relativeX=e.clientX-canvas.offsetLeft;
//     if(relativeX > 0 && relativeX < canvas.width){
//         paddleX=relativeX-paddleWidth / 2;
//     }
// }
// //main function
// function init(){
//     ctx.clearRect(0,0,canvas.width,canvas,height);
//     drawPaddle();
//     if(x + dx > canvas.width - ballRadius || x + dx < ballRadius)
//     {
//         dx=-dx;
//     }
//     if(y + dy < ballRadius){
//         dy=-dy;
//     }
//     else if(y + dy > canvas.height-ballRadius)
//     {
//         if(x> paddleX && x < paddleX + paddleWidth){
//             dy=-dy;
//         }
//         else{
//             alert('Game Over!');
//             document.location.reload();
//         }
//     }
// }
// setInterval(init,10);


let canvas = document.getElementById('game');
let ctx = canvas.getContext('2d');

// Ball properties
let ballRadius = 9;
let x = Math.random() * canvas.width;
let y = canvas.height - 40;
let dx = 2;
let dy = -2;

// Paddle properties
let paddleHeight = 15;
let paddleWidth = 72;
let paddleX = (canvas.width - paddleWidth) / 2;

// // Draw the ball
// function drawBall() {
//   ctx.beginPath();
//   ctx.arc(x, y, ballRadius, 0, Math.PI * 2);
//   ctx.fillStyle = '#0095DD';
//   ctx.fill();
//   ctx.closePath();
// }

// Draw the paddle
function drawPaddle() {
  ctx.beginPath();
  ctx.rect(paddleX, canvas.height - paddleHeight, paddleWidth, paddleHeight);
  ctx.fillStyle = '#333';
  ctx.fill();
  ctx.closePath();
}

// Mouse move handler
document.addEventListener("mousemove", mouseMoveHandler, false);
function mouseMoveHandler(e) {
  let relativeX = e.clientX - canvas.offsetLeft;
  if (relativeX > 0 && relativeX < canvas.width) {
    paddleX = relativeX - paddleWidth / 2;
  }
}
// Bricks
let rowCount = 5;
let columnCount = 9;
let brickWidth = 54;
let brickHeight = 18;
let brickPadding = 12;
let leftOffset = 33;
let topOffset = 30; // Added missing variable
let score = 0;

// Bricks array
let bricks = [];
for (let c = 0; c < columnCount; c++) {
  bricks[c] = [];
  for (let r = 0; r < rowCount; r++) {
    bricks[c][r] = { x: 0, y: 0, status: 1 };
  }
}

// Draw Bricks
function drawBricks() {
  for (let c = 0; c < columnCount; c++) {
    for (let r = 0; r < rowCount; r++) {
      if (bricks[c][r].status === 1) {
        let brickX = (c * (brickWidth + brickPadding)) + leftOffset;
        let brickY = (r * (brickHeight + brickPadding)) + topOffset;
        bricks[c][r].x = brickX;
        bricks[c][r].y = brickY;

        ctx.beginPath();
        ctx.rect(brickX, brickY, brickWidth, brickHeight);
        ctx.fillStyle = '#333';
        ctx.fill();
        ctx.closePath();
      }
    }
  }
}
//Draw Ball
function drawBall(){
    ctx.beginPath();
    ctx.arc(x,y,ballRadius,0,Math.PI*2);
    ctx.fillStyle='#333';
    ctx.fill();
    ctx.closePath();

}
//check ball hit bricks
function hitDetection(){
    for(let c=0;c<columnCount;c++){
        for(r=0;r<rowCount;r++){
            let b=bricks[c][r];
            if(b.status===1){
                if(x>b.x && x<b.x+brickWidth && y > b.y && y < b.y + brickHeight){
                    dy=-dy;
                    b.status=0;
                    score++;
                    //check win
                    if(score===rowCount * columnCount){
                        alert('You Win!');
                        document.location.reload();
                    }
                }
            }
        }
    }
}
//Track Score
function trackScore () {
    ctx.font='bold 16px sans-serif';
    ctx.fillStyle='#333';
    ctx.fillText('Score:'+score,8,24);
}
//get the reset button
const resetBtn=document.getElementById("reset-btn");
resetBtn.addEventListener("click",resetGame);
function resetGame(){
    location.reload();
}
// Main game loop
function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  drawBall();
  drawPaddle();
  drawBricks();
  hitDetection();
  trackScore ();
  // Ball movement
  if (x + dx > canvas.width - ballRadius || x + dx < ballRadius) {
    dx = -dx;
  }
  if (y + dy < ballRadius) {
    dy = -dy;
  } else if (y + dy > canvas.height - ballRadius) {
    if (x > paddleX && x < paddleX + paddleWidth) {
      dy = -dy;
    } else {
      alert('Game Over!');
      document.location.reload();
    }
  }

  
  if(y+dy>canvas.height-ballRadius||y+dy<ballRadius)
  {
    dy=-dy;
  }
x += dx;
  y += dy;
}

setInterval(draw, 10);