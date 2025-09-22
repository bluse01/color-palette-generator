const generateButton = document.getElementById("regen");
const generateIcon = document.getElementById("regen-icon");

const copyButton = document.querySelectorAll(".copy");
const copyIcon = document.querySelectorAll(".copy-icon");
const colorString = document.querySelectorAll(".color-string");
const colorDiv = document.querySelectorAll(".color-wrapper");
const colorPalettes = document.querySelectorAll(".color-palette");

function generateNewColor() {
    const letters = "0123456789ABCDEF";
    let color = "#";

    for (let i = 0; i < 6; i++) {
        color += letters[Math.floor(Math.random() * 16)];
    }
    return color
}

function generatePalette() {
    const colors = [];

    for (let i = 0; i < 5; i++) {
        colors.push(generateNewColor());
    }

    updatePaletteDisplay(colors);
}

function updatePaletteDisplay(colors) {
    Array.from(colorPalettes).forEach((element, index) => {
        element.querySelector(".color-string").textContent = colors[index];
        element.querySelector(".color-wrapper").style.backgroundColor = colors[index];
    });
}

const copyText = async (colorcode) => {
    try {
        await navigator.clipboard.writeText(colorcode);
    } catch (err) {
        console.error('Failed to copy: ', err);
    }
}

const updateColorDisplay = (colorcode, targetElement) => {
    colorcode.classList.add("colorActive");
    targetElement.classList.add("colorActive");

    setTimeout(() => {
        colorcode.classList.remove("colorActive");
        targetElement.classList.remove("colorActive");
    }, 400)
    copyText(colorcode.textContent);
}

const updateIconDisplay = (icon) => {
    icon.classList.remove("fa-copy");
    icon.classList.add("fa-check");

    setTimeout(() => {
        icon.classList.remove("fa-check");      
        icon.classList.add("fa-copy"); 
    }, 580);
}

const rotateIcon = (icon) => {
    icon.style.transform = "rotate(360deg)";

    setTimeout(() => {
        icon.style.transform = "rotate(0deg)";
    }, 500)
}

Array.from(colorPalettes).forEach((palette) => {
    palette.addEventListener("click", (event) => {
        const colorString = palette.querySelector(".color-string");
        const copyIcon = palette.querySelector(".copy-icon");
        const colorBox = palette.querySelector(".color-wrapper");
        
        updateColorDisplay(colorString, copyIcon);
        updateIconDisplay(copyIcon);
    })
})

generateButton.addEventListener("click", () => {
    rotateIcon(generateIcon);
    generatePalette();
});

generatePalette();