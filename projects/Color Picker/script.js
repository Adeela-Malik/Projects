const colorInput = document.getElementById("colorInput");
const previewBox = document.getElementById("previewBox");
const hexValue = document.getElementById("hexValue");
const rgbValue = document.getElementById("rgbValue");

colorInput.addEventListener("input", () => {
    const color = colorInput.value;

    // Update preview box
    previewBox.style.background = color;

    // Update HEX
    hexValue.textContent = color;

    // Convert HEX → RGB
    const r = parseInt(color.substr(1, 2), 16);
    const g = parseInt(color.substr(3, 2), 16);
    const b = parseInt(color.substr(5, 2), 16);

    rgbValue.textContent = `rgb(${r}, ${g}, ${b})`;
});