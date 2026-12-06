
const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const GAME_WIDTH = 1000;
const GAME_HEIGHT = 600;

let animationFrame = 0;

// Game state
const gameState = {
    running: true,
    level: 1,
    phase: 1,
    score: 0,
    time: 0
};

// Background
function drawBackground() {
    const gradient = ctx.createLinearGradient(
        0, 0, 0, GAME_HEIGHT
    );

    gradient.addColorStop(0, "#b8d9b0");
    gradient.addColorStop(1, "#e4d8ad");

    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, GAME_WIDTH, GAME_HEIGHT);

    // Sun
    ctx.fillStyle = "#ffe69a";
    ctx.beginPath();
    ctx.arc(850, 90, 42, 0, Math.PI * 2);
    ctx.fill();

    // Distant mountains
    ctx.fillStyle = "#8cae91";

    ctx.beginPath();
    ctx.moveTo(0, 270);
    ctx.lineTo(180, 100);
    ctx.lineTo(360, 270);
    ctx.lineTo(550, 130);
    ctx.lineTo(760, 270);
    ctx.lineTo(1000, 140);
    ctx.lineTo(1000, 350);
    ctx.lineTo(0, 350);
    ctx.closePath();
    ctx.fill();

    // Garden ground
    ctx.fillStyle = "#789b5b";
    ctx.fillRect(0, 350, GAME_WIDTH, 250);

    // Pond
    ctx.fillStyle = "#75b8bc";
    ctx.beginPath();
    ctx.ellipse(500, 500, 220, 45, 0, 0, Math.PI * 2);
    ctx.fill();
}

// Draw bonsai tree
function drawBonsai(x, y, scale = 1) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);

    // Tree trunk
    ctx.strokeStyle = "#70462b";
    ctx.lineWidth = 13;
    ctx.lineCap = "round";

    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(0, -65);
    ctx.lineTo(-25, -95);
    ctx.moveTo(0, -65);
    ctx.lineTo(28, -105);
    ctx.stroke();

    // Leaves
    const leaves = [
        [-25, -100, 35],
        [25, -110, 38],
        [0, -140, 42],
        [-5, -75, 30]
    ];

    leaves.forEach(([lx, ly, radius]) => {
        ctx.fillStyle = "#397747";
        ctx.beginPath();
        ctx.arc(lx, ly, radius, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = "#66a96b";
        ctx.beginPath();
        ctx.arc(lx - 8, ly - 8, radius * 0.55, 0, Math.PI * 2);
        ctx.fill();
    });

    // Tree base
    ctx.fillStyle = "#8b6040";
    ctx.fillRect(-30, 0, 60, 10);

    ctx.restore();
}

// Wooden platform
function drawPlatform(x, y, width, height) {
    ctx.fillStyle = "#754728";
    ctx.fillRect(x, y, width, height);

    ctx.fillStyle = "#b77a42";
    ctx.fillRect(x, y, width, 7);

    ctx.strokeStyle = "#5c3927";
    ctx.lineWidth = 2;

    for (let i = 20; i < width; i += 40) {
        ctx.beginPath();
        ctx.moveTo(x + i, y + 8);
        ctx.lineTo(x + i, y + height);
        ctx.stroke();
    }
}

// Narrow bridge
function drawBridge(x1, y1, x2, y2) {
    ctx.strokeStyle = "#70472d";
    ctx.lineWidth = 14;
    ctx.lineCap = "round";

    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();

    ctx.strokeStyle = "#c28b53";
    ctx.lineWidth = 4;

    ctx.beginPath();
    ctx.moveTo(x1, y1 - 3);
    ctx.lineTo(x2, y2 - 3);
    ctx.stroke();
}

// Decorative stones
function drawStones() {
    const stones = [
        [100, 520, 28],
        [170, 550, 18],
        [800, 510, 30],
        [890, 545, 20]
    ];

    stones.forEach(([x, y, radius]) => {
        ctx.fillStyle = "#8b9281";
        ctx.beginPath();
        ctx.ellipse(x, y, radius, radius * 0.6, 0, 0, Math.PI * 2);
        ctx.fill();
    });
}

// Garden scene
function drawGarden() {
    drawBackground();

    // Terraces
    drawPlatform(40, 390, 260, 28);
    drawPlatform(370, 330, 260, 28);
    drawPlatform(700, 390, 260, 28);

    // Bridges
    drawBridge(300, 390, 370, 330);
    drawBridge(630, 330, 700, 390);

    // Bonsai trees
    drawBonsai(130, 385, 0.9);
    drawBonsai(500, 325, 0.85);
    drawBonsai(830, 385, 1);

    // Stones
    drawStones();

    // Garden decorations
    ctx.fillStyle = "#d9b879";
    ctx.fillRect(920, 270, 12, 85);

    ctx.fillStyle = "#a34e35";
    ctx.beginPath();
    ctx.moveTo(900, 275);
    ctx.lineTo(952, 275);
    ctx.lineTo(940, 260);
    ctx.lineTo(912, 260);
    ctx.closePath();
    ctx.fill();
}

// Animation loop
function gameLoop() {
    if (!gameState.running) return;

    ctx.clearRect(0, 0, GAME_WIDTH, GAME_HEIGHT);

    drawGarden();

    animationFrame++;

    requestAnimationFrame(gameLoop);
}

// Start game
function startGame() {
    gameState.running = true;
    gameLoop();
}

startGame();
