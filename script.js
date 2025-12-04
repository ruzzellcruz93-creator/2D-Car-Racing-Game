
const playBtn = document.getElementById("playBtn");
const howBtn = document.getElementById("howBtn");
const closeHowBtn = document.getElementById("close");

const road = document.getElementById("road");
const player = document.getElementById("player");
const howBox = document.getElementById("tutorial");
const scoreBox = document.getElementById("scoreBox");

let gameRunning = false;
let playerX = 0;
let obstacles = [];
let speed = 6;
let spawnTimer;
let score = 0;
let scoreTimer;

playBtn.addEventListener("click", () => {
    if (!gameRunning) startGame();
    else stopGame();
});

howBtn.addEventListener("click", () => { howBox.style.display = "block"; });
closeHowBtn.addEventListener("click", () => { howBox.style.display = "none"; });

function startGame() {
    road.style.display = "block";
    playBtn.textContent = "Stop Game";

    gameRunning = true;
    score = 0;
    scoreBox.textContent = "Score: 0";

    playerX = road.offsetWidth / 2 - 40;
    player.style.left = playerX + "px";

    document.addEventListener("keydown", moveCar);

    spawnTimer = setInterval(spawnObstacle, 1500);
    scoreTimer = setInterval(() => {
        score++;
        scoreBox.textContent = "Score: " + score;
    }, 200);

    requestAnimationFrame(gameLoop);
}

function stopGame() {
    gameRunning = false;
    playBtn.textContent = "Play Game";

    road.style.display = "none";
    document.removeEventListener("keydown", moveCar);

    obstacles.forEach(o => o.remove());
    obstacles = [];

    clearInterval(spawnTimer);
    clearInterval(scoreTimer);
}

function moveCar(e) {
    if (e.key === "ArrowLeft") playerX -= 22;
    else if (e.key === "ArrowRight") playerX += 22;

    const maxX = road.offsetWidth - 160;

    playerX = Math.max(0, Math.min(maxX, playerX));
    player.style.left = playerX + "px";
}

function spawnObstacle() {
    const obs = document.createElement("div");
    obs.classList.add("obstacle");
    obs.style.left = Math.random() * (road.offsetWidth - 80) + "px";
    road.appendChild(obs);
    obstacles.push(obs);
}

function gameLoop() {
    if (!gameRunning)
        return;

    obstacles.forEach((obs, index) => {
        let top = parseInt(getComputedStyle(obs).top);
        obs.style.top = top + speed + "px";

        if (isColliding(player, obs)) {
            alert("Game Over.\nYour final score is : " + score);
            stopGame();
        }

        if (top > road.offsetHeight) {
            obs.remove();
            obstacles.splice(index, 1);
        }
    });

    requestAnimationFrame(gameLoop);
}

function isColliding(a, b) {
    const r1 = a.getBoundingClientRect();
    const r2 = b.getBoundingClientRect();

    return !(
        r1.bottom < r2.top ||
        r1.top > r2.bottom || r1.right < r2.left || r1.left > r2.right
    );
}
