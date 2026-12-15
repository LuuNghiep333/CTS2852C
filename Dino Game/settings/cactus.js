import { getCSSProperty, increaseCSSProperty, setCSSProperty } from "./updateProperty.js";

const speed = 0.05,
    cactusIntervalMin = 500,
    cactusIntervalMax = 2500,
    worldElement = document.querySelector("[data-world]");

let nextCactusTime;
export function setupCactus() {
    nextCactusTime = cactusIntervalMin;
}

export function updateCactus(frameRate, speedScale) {
    document.querySelectorAll("[data-cactus]").forEach(cactus => {
        increaseCSSProperty(cactus, "--left", frameRate * speedScale * speed * -1);
        if (getCSSProperty(cactus, "--left") <= -100) {
            cactus.remove();
        }
    });
    if (nextCactusTime <= 0) {
        createCactus();
        nextCactusTime = randomSpawn(cactusIntervalMin, cactusIntervalMax) / speedScale;
    }
    nextCactusTime = nextCactusTime - frameRate;
}

export function touchCactus() {
    return [...document.querySelectorAll("[data-cactus]")].map(cactus => {
        return cactus.getBoundingClientRect();
    })
}

function createCactus() {
    const cactus = document.createElement("img");
    cactus.dataset.cactus = true;
    cactus.src = "imgs/cactus" + Math.floor(Math.random() * 3) + ".png";
    cactus.classList.add("cactus");
    setCSSProperty(cactus, "--left", 100);
    worldElement.appendChild(cactus);
}

function randomSpawn(min, max) {
    return Math.floor(Math.random() * (max - min + 1) + min);
}
