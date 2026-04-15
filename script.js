let array = [];
const container = document.getElementById("array-container");

// Create array from user input
function createArray() {
  const input = document.getElementById("arrayInput").value;

  if (!input) {
    alert("Please enter some numbers!");
    return;
  }

  array = input.split(",").map(num => parseInt(num.trim()));

  if (array.some(isNaN)) {
    alert("Invalid input! Use numbers separated by commas.");
    return;
  }

  displayArray();
}

// Display bars
function displayArray() {
  container.innerHTML = "";

  array.forEach(value => {
    let bar = document.createElement("div");
    bar.classList.add("bar");
    bar.style.height = `${value * 3}px`;
    bar.innerText = value;
    container.appendChild(bar);
  });
}

// Sleep function (for animation)
function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

// Bubble Sort with animation
async function bubbleSort() {
  if (array.length === 0) {
    alert("Please create an array first!");
    return;
  }

  const sortBtn = document.getElementById("sortBtn");
  const createBtn = document.getElementById("createBtn");

  // Disable buttons while sorting
  sortBtn.disabled = true;
  createBtn.disabled = true;

  let bars = document.getElementsByClassName("bar");

  for (let i = 0; i < array.length; i++) {
    let swapped = false;

    for (let j = 0; j < array.length - i - 1; j++) {

      // Highlight current comparison
      bars[j].classList.add("active");
      bars[j + 1].classList.add("active");

      await sleep(400);

      if (array[j] > array[j + 1]) {
        swapped = true;

        // Swap values
        let temp = array[j];
        array[j] = array[j + 1];
        array[j + 1] = temp;

        // Update UI
        bars[j].style.height = `${array[j] * 3}px`;
        bars[j].innerText = array[j];

        bars[j + 1].style.height = `${array[j + 1] * 3}px`;
        bars[j + 1].innerText = array[j + 1];
      }

      // Remove highlight
      bars[j].classList.remove("active");
      bars[j + 1].classList.remove("active");
    }

    // Mark last sorted element
    bars[array.length - i - 1].classList.add("sorted");

    // Optimization: stop if already sorted
    if (!swapped) break;
  }

  // Enable buttons after sorting
  sortBtn.disabled = false;
  createBtn.disabled = false;
}