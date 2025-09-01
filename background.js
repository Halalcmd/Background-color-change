// Function to generate a random HEX color
function getRandomColor() {
    const letters = "0123456789ABCDEF";
    let color = "#";
    for (let i = 0; i < 6; i++) {
        color += letters[Math.floor(Math.random() * 16)];
    }
    return color;
}

// Function to change the background color
function changeBackgroundColor() {
    const randomColor = getRandomColor();
    document.body.style.backgroundColor = randomColor;
    document.getElementById("colorCode").textContent = `Current Color: ${randomColor}`;
}

// Function to reset the background color to white
function resetBackgroundColor() {
    document.body.style.backgroundColor = "#FFFFFF";
    document.getElementById("colorCode").textContent = "Current Color: #FFFFFF";
}

// Add event listeners to buttons
document.getElementById("changeColorBtn").addEventListener("click", changeBackgroundColor);
document.getElementById("resetColorBtn").addEventListener("click", resetBackgroundColor);
