const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");
const ballRadius = 10;
let x = canvas.width / 2;
let y = canvas.height - 30;
let dx = 2;
let dy = -2;
let ballColor = "blue";

const colors = ["blue", "red", "yellow", "green", "smoke", "whitesmoke", "cyan"]
const randInt = (max = colors.length - 1) => Math.floor(Math.random() * max);
const randColor = () => colors[randInt()]

function drawBall(color) {
  ctx.beginPath();
  ctx.arc(x, y, ballRadius, 0, Math.PI * 2);
  ctx.fillStyle = color;
  ctx.fill();
  ctx.closePath();
}


function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  drawBall(ballColor);

  const xWallHit = x + dx > canvas.width - ballRadius || x + dx < ballRadius;
  const yWallHit = y + dy > canvas.height - ballRadius || y + dy < ballRadius;

  if (xWallHit) {
    ballColor = randColor();
    dx = -dx;
  }

  if (yWallHit) {
    dy = -dy;
  }

  if (xWallHit || yWallHit) {

    ballColor = randColor();
  }

  x += dx;
  y += dy;
}

function startGame() {
  setInterval(draw, 10);
}

const runButton = document.getElementById("startButton");
runButton.addEventListener("click", () => {
  startGame();
  runButton.disabled = true;
});
