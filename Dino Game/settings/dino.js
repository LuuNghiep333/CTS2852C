import { getCSSProperty, increaseCSSProperty, setCSSProperty } from "./updateProperty.js";

const dinoElement = document.querySelector("[data-dino]"),
    jumpSpeed = 0.5,
    gravity = 0.0015,
    frameTime = 100;

let isJump,
    dinoFrame,  
    currentFrameTime,
    velocity_Y = 0;

export function setupDino() {
    isJump = false;
    dinoFrame = 0;
    currentFrameTime = 0; 
    setCSSProperty(dinoElement, "--bottom", 0);
    document.removeEventListener("keydown", onJump);
    document.addEventListener("keydown", onJump);
}

export function updateDino(frameRate, speedScale) {
    dinoRun(frameRate, speedScale);
    dinoJump(frameRate);
}

function dinoRun(frameRate, speedScale) {
    if (isJump) {
        dinoElement.src = "imgs/dino-idle.png";
        return;
    }  
    if (currentFrameTime >= frameTime) {
        dinoFrame = (dinoFrame + 1) % 2;
        dinoElement.src = "imgs/dino-run" + dinoFrame +".png";
        currentFrameTime = currentFrameTime - frameTime;
    }
    currentFrameTime = currentFrameTime + (frameRate * speedScale);
}

export function dinoTouch() {
    return dinoElement.getBoundingClientRect();
}

export function dinoLose() {
    dinoElement.src = "imgs/dino-lose.png";
}

function dinoJump(frameRate) {
    if(!isJump) return;
    increaseCSSProperty(dinoElement, "--bottom", velocity_Y * frameRate)
    if(getCSSProperty(dinoElement, "--bottom") <= 0) {
        setCSSProperty(dinoElement, "--bottom", 0);
        isJump = false;
    }
    velocity_Y = velocity_Y - (gravity * frameRate);
}

function onJump (press) {
    if(press.code !== "Space" || isJump) return;
    velocity_Y = jumpSpeed;
    isJump = true;
}
