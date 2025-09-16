// ===============================
// Animation Trigger
// ===============================
const animateBtn = document.getElementById("animateBtn");
const animatedBox = document.getElementById("animated-box");

animateBtn.addEventListener("click", () => {
  // Trigger CSS transition
  animatedBox.style.backgroundColor = "#6A5ACD";
  animatedBox.style.transform = "rotate(360deg)";
  
  // Trigger keyframe animation
  animatedBox.style.animation = "bounce 1s";
  
  // Remove animation after it ends so it can be retriggered
  animatedBox.addEventListener("animationend", () => {
    animatedBox.style.animation = "";
  }, { once: true });
});

// ===============================
// Function & Scope Demonstration
// ===============================

// Function with parameters and return value
function sum(a, b) {
  let internalMessage = "Computing sum..."; // variable inside function scope
  console.log(internalMessage);
  return a + b;
}

// Function to display result
function displaySum() {
  const result = sum(10, 15); // Call sum with parameters
  const output = document.getElementById("function-output");
  output.textContent = "The sum of 10 and 15 is: " + result;
}

// Event listener for button
const computeBtn = document.getElementById("computeBtn");
computeBtn.addEventListener("click", displaySum);
