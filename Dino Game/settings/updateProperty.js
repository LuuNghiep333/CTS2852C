export function getCSSProperty(e, p) {
    return parseFloat(getComputedStyle(e).getPropertyValue(p)) || 0;
}
export function setCSSProperty(e, p, value) {
    e.style.setProperty(p, value);
}
export function increaseCSSProperty(e, p, iValue) {
    setCSSProperty(e, p, getCSSProperty(e, p) + iValue);
}
