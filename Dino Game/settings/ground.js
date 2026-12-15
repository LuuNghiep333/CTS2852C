import { getCSSProperty, setCSSProperty, increaseCSSProperty } from "./updateProperty.js";
const speed = 0.05;
const groundElements = document.querySelectorAll("[data-ground]");

export function setupGround() {
    setCSSProperty(groundElements[0], "--left", 0);
    setCSSProperty(groundElements[1], "--left", 100);
}

export function updateGround(frameRate) {
    groundElements.forEach(ground => {
        increaseCSSProperty(ground, "--left", frameRate * speed * -1);
        if(getCSSProperty(ground, "--left") <= -100) {
            increaseCSSProperty(ground, "--left", 200);
        }  
    })
}
