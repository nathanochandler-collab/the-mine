const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

// Load assets
const miner = new Image();
miner.src = 'assets/miner.png';

// Game state
let x = 400, y = 300;
let facingRight = true;

document.addEventListener('keydown', (e) => {
  switch(e.key) {
    case controls.left:
      x -= 10;
      facingRight = false;
      break;
    case controls.right:
      x += 10;
      facingRight = true;
      break;
  }
});

function gameLoop() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  ctx.save();
  if (!facingRight) {
    ctx.scale(-1, 1);
    ctx.drawImage(miner, -x - miner.width, y);
  } else {
    ctx.drawImage(miner, x, y);
  }
  ctx.restore();

  requestAnimationFrame(gameLoop);
}

gameLoop();