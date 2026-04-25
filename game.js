// Pong Game JavaScript Logic

// Set up canvas and context
const canvas = document.getElementById('pong');
const context = canvas.getContext('2d');

// Create the pong paddle
const paddleWidth = 10, paddleHeight = 100;
const playerPaddle = { x: 0, y: canvas.height / 2 - paddleHeight / 2, width: paddleWidth, height: paddleHeight, dy: 0 };
const computerPaddle = { x: canvas.width - paddleWidth, y: canvas.height / 2 - paddleHeight / 2, width: paddleWidth, height: paddleHeight };

// Create the pong ball
const ballSize = 10;
const ball = { x: canvas.width / 2, y: canvas.height / 2, size: ballSize, speed: 5, dx: 5, dy: 5 };

let playerScore = 0;
let computerScore = 0;

// Key handling
document.addEventListener('keydown', function(event) {
    if (event.key === 'ArrowUp') {
        playerPaddle.dy = -5;
    } else if (event.key === 'ArrowDown') {
        playerPaddle.dy = 5;
    }
});

document.addEventListener('keyup', function(event) {
    if (event.key === 'ArrowUp' || event.key === 'ArrowDown') {
        playerPaddle.dy = 0;
    }
});

// Update game elements
function update() {
    // Move paddles
    playerPaddle.y += playerPaddle.dy;
    computerPaddle.y += (ball.y - (computerPaddle.y + paddleHeight / 2)) * 0.1; // Simple AI

    // Prevent paddles from going out of bounds
    playerPaddle.y = Math.max(Math.min(playerPaddle.y, canvas.height - paddleHeight), 0);
    computerPaddle.y = Math.max(Math.min(computerPaddle.y, canvas.height - paddleHeight), 0);

    // Move ball
    ball.x += ball.dx;
    ball.y += ball.dy;

    // Ball collision with top and bottom
    if (ball.y + ball.size > canvas.height || ball.y - ball.size < 0) {
        ball.dy *= -1; // Reverse direction
    }

    // Ball collision with paddles
    if (ball.x < playerPaddle.x + playerPaddle.width &&
        ball.y > playerPaddle.y &&
        ball.y < playerPaddle.y + playerPaddle.height) {
        ball.dx *= -1; // Reverse ball direction
        ball.x = playerPaddle.x + playerPaddle.width; // Prevent sticking
    }

    if (ball.x + ball.size > computerPaddle.x &&
        ball.y > computerPaddle.y &&
        ball.y < computerPaddle.y + computerPaddle.height) {
        ball.dx *= -1; // Reverse ball direction
        ball.x = computerPaddle.x - ball.size; // Prevent sticking
    }

    // Scoring
    if (ball.x + ball.size < 0) {
        computerScore++; // Computer scores
        resetBall();
    } else if (ball.x - ball.size > canvas.width) {
        playerScore++; // Player scores
        resetBall();
    }
}

// Reset ball to center
function resetBall() {
    ball.x = canvas.width / 2;
    ball.y = canvas.height / 2;
    ball.dx *= -1;
}

// Render game elements
function draw() {
    // Clear canvas
    context.clearRect(0, 0, canvas.width, canvas.height);

    // Draw paddles
    context.fillStyle = '#FFF';
    context.fillRect(playerPaddle.x, playerPaddle.y, playerPaddle.width, playerPaddle.height);
    context.fillRect(computerPaddle.x, computerPaddle.y, computerPaddle.width, computerPaddle.height);

    // Draw ball
    context.beginPath();
    context.arc(ball.x, ball.y, ball.size, 0, Math.PI * 2);
    context.fill();

    // Draw scores
    context.font = '32px Arial';
    context.fillText(playerScore, canvas.width / 4, canvas.height / 5);
    context.fillText(computerScore, (canvas.width / 4) * 3, canvas.height / 5);
}

// Main game loop
function gameLoop() {
    update();
    draw();
    requestAnimationFrame(gameLoop);
}

// Start the game
gameLoop();