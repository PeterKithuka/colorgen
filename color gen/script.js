const generateBtn = document.getElementById("generate-btn");
const colorBoxesContainer = document.querySelector(".color-boxes");

generateBtn.addEventListener("click", generatePalette);

function generatePalette() {
    const colors = [];

    for(let i=0; i<5; i++){
        colors.push(generateRandomColor());

    }
    updatePalette(colors);
}
function generateRandomColor() {
    const letters = "0123456789ABCDEF";
    let color = "#";
    for(let i=0; i<6; i++){
        color += letters[Math.floor(Math.random()*16)];
    }
    return color;

}
function updatePalette(colors) {
    const colorBoxes = document.querySelectorAll(".color-box");

    colorBoxes.forEach((box, index) => {
        const colorDiv = box.querySelector(".color");
        const hexValue = box.querySelector(".hex-value");

        colorDiv.style.backgroundColor = colors[index];
        hexValue.textContent = colors[index];
    });
}
generatePalette();