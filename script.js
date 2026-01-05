const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

const CWIDTH = 400;
const CHEIGHT = 400;

canvas.height = CHEIGHT;
canvas.width = CWIDTH;


// ctx.fillStyle = "rgb(0 0 200 / 50%)"
// ctx.fillRect(CWIDTH / 2 - 50, CHEIGHT / 2 - 50, 100, 100)


ctx.beginPath();
ctx.arc(CWIDTH / 2, CHEIGHT / 2, 50, 0, Math.PI * 2, true);
ctx.moveTo(CWIDTH / 2 - 35, CHEIGHT / 2)

ctx.arc(CWIDTH / 2, CHEIGHT / 2, 35, 0, Math.PI, false);


ctx.moveTo(CWIDTH / 2 - 15, CHEIGHT / 2 - 10)
ctx.arc(CWIDTH / 2 - 20, CHEIGHT / 2 - 10, 5, 0, Math.PI * 2, true);

ctx.moveTo(CWIDTH / 2 + 25, CHEIGHT / 2 - 10)
ctx.arc(CWIDTH / 2 + 20, CHEIGHT / 2 - 10, 5, 0, Math.PI * 2, true);

ctx.stroke();


// ctx.arc(75, 75, 50, 0, Math.PI * 2, true); // Outer circle
// ctx.moveTo(110, 75);
// ctx.arc(75, 75, 35, 0, Math.PI, false); // Mouth (clockwise)
// ctx.moveTo(65, 65);
// ctx.arc(60, 65, 5, 0, Math.PI * 2, true); // Left eye
// ctx.moveTo(95, 65);
// ctx.arc(90, 65, 5, 0, Math.PI * 2, true); // Right eye
// ctx.stroke();

