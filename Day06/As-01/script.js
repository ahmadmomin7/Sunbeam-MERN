
let count = 0;

// Select HTML elements
let counter = document.getElementById("count");

let incrementBtn = document.getElementById("increment");
let decrementBtn = document.getElementById("decrement");
let resetBtn = document.getElementById("reset");

// Function to update counter
function updateCounter() {

    counter.textContent = count;

    // Change colour according to value
    if (count > 0) {
        counter.style.color = "green";
    }
    else if (count < 0) {
        counter.style.color = "red";
    }
    else {
        counter.style.color = "black";
    }
}

// Increment button
incrementBtn.addEventListener("click", function() {
    count++;
    updateCounter();
});

// Decrement button
decrementBtn.addEventListener("click", function() {
    count--;
    updateCounter();
});

// Reset button
resetBtn.addEventListener("click", function() {
    count = 0;
    updateCounter();
});
