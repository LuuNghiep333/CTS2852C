import { setupGround, updateGround } from "./settings/ground.js"
import { setupDino, updateDino, dinoTouch, dinoLose } from "./settings/dino.js"
import { setupCactus, updateCactus, touchCactus } from "./settings/cactus.js";

const worldWidth = 100,
    worldHeight = 45,
    speedIncrease = 0.000001; 

const worldElement = document.querySelector("[data-world]"),
    scoreElement = document.querySelector("[data-score]"),
    startScreenElement = document.querySelector("[data-startScreen]");

worldScale();
window.addEventListener("resize", worldScale);
document.addEventListener("keydown", gameStart, {once: true})

let lastTime,
    speedScale,
    score;

function update(currentTime) {
    if (lastTime == null) {
        lastTime = currentTime;
        window.requestAnimationFrame(update);
        return;
    }
    const frameRate = currentTime - lastTime;
    console.log(frameRate);
    updateGround(frameRate, speedScale);
    updateDino(frameRate, speedScale);
    updateCactus(frameRate, speedScale);
    updateSpeed(frameRate);
    updateScore(frameRate);
    if(checkLose()) return gameStop();

    lastTime = currentTime;
    window.requestAnimationFrame(update);
}

function checkLose() {
    const dinoReach = dinoTouch();
    return touchCactus().some(rect => isCollide(rect, dinoReach));
}

function isCollide(rect1, rect2) {
    return (
        rect1.left < rect2.right && 
        rect1.top < rect2.bottom &&
        rect1.right > rect2.left &&
        rect1.bottom > rect2.top
    )    
}

function updateSpeed(frameRate) {
    speedScale = speedScale + (frameRate * speedIncrease);
}

function updateScore(frameRate) {
    score = score + (frameRate * 0.01);
    scoreElement.textContent = Math.floor(score); 
}

function gameStart() {
    lastTime = null;
    speedScale = 1; 
    score = 0;
    setupGround();
    setupDino();
    setupCactus();
    startScreenElement.classList.add("hide");
    window.requestAnimationFrame(update);
}

function gameStop() {
    dinoLose();
    setTimeout(() => {
        document.addEventListener("keydown", gameStart, {once: true});
        startScreenElement.classList.remove("hide");
    }, 100);
}

function worldScale() {
    let ratioScale;
    if (window.innerWidth / window.innerHeight < worldWidth / worldHeight) {
        ratioScale = window.innerWidth / worldWidth;
    }
    else {
        ratioScale = window.innerHeight/ worldHeight;
    }
    worldElement.style.width = (worldWidth * ratioScale) + "px";
    worldElement.style.height = (worldHeight * ratioScale) + "px";
}
