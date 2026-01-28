const images = [
    "./assets/cute-cat-a.png",
    "./assets/cute-cat-b.jpg",
    "./assets/cute-cat-c.jpg",
];


// Write your code here  
// The image element
const imgElement = document.getElementById("carousel-img");
const forwardBtn = document.getElementById("forward-btn");
const backwardBtn = document.getElementById("backward-btn");
const autoForwardBtn = document.getElementById("auto-forward");
const autoBackwardBtn = document.getElementById("auto-backward");
const stopBtn = document.getElementById("stop");

let currentIndex = 0; // The current index of the image being displayed
let timer = null; // A variable to store the timer (Level 2)

// THe initial image
function updateImage() {
  imgElement.src = images[currentIndex];
}

// Function to go forward (with wrap-around)
function goForward() {
  currentIndex++;
  if (currentIndex >= images.length) {
    currentIndex = 0; // If past the last image, go back to the first
  } 
  updateImage();
}

// Function to go backward (with wrap-around)
function goBackward() {
  currentIndex--;
  if (currentIndex < 0) {
    currentIndex = images.length - 1; 
  }
  updateImage();
}

// Function to stop automatic movement
function stopAuto() {
  clearInterval(timer);
// Activate the buttons again
  autoForwardBtn.disabled = false;
  autoBackwardBtn.disabled = false;
}


forwardBtn.addEventListener("click", () => {
  stopAuto();
  goForward();
});

// 
backwardBtn.addEventListener("click", () => {
  stopAuto();
  goBackward();
});

// The auto forward button
autoForwardBtn.addEventListener("click", () => {
  autoForwardBtn.disabled = true;
  autoBackwardBtn.disabled = true;
  timer = setInterval(goForward, 2000); // The interval is 2000 milliseconds
});
// The auto backward button
autoBackwardBtn.addEventListener("click", () => {
  autoForwardBtn.disabled = true;
  autoBackwardBtn.disabled = true;
  timer = setInterval(goBackward, 2000);
});

// The stop button
stopBtn.addEventListener("click", stopAuto);
