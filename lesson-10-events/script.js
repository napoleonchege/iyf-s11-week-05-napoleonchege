// =========================
// CREATE A FORM
// =========================

// Create a form
const form = document.createElement("form");

// Create a name input
const nameInput = document.createElement("input");
nameInput.type = "text";
nameInput.placeholder = "Enter your name";

// Create an email input
const emailInput = document.createElement("input");
emailInput.type = "email";
emailInput.placeholder = "Enter your email";

// Create a submit button
const submitBtn = document.createElement("button");
submitBtn.type = "submit";
submitBtn.textContent = "Submit";

// Add inputs and button to the form
form.appendChild(nameInput);
form.appendChild(document.createElement("br"));

form.appendChild(emailInput);
form.appendChild(document.createElement("br"));

form.appendChild(submitBtn);

// Add the form to the webpage
document.body.appendChild(form);


// =========================
// CREATE A BUTTON
// =========================

// Create a button
const button = document.createElement("button");

// Add text to the button
button.textContent = "Click Me";

// Add button to the webpage
document.body.appendChild(button);


// =========================
// BUTTON EVENT LISTENERS
// =========================

// Runs when the button is clicked
button.addEventListener("click", function () {
    console.log("Button clicked!");
});

// Runs when the button is double-clicked
button.addEventListener("dblclick", function () {
    console.log("Button double-clicked!");
});

// Runs when the mouse enters the button
button.addEventListener("mouseenter", function () {
    console.log("Mouse entered the button");
});

// Runs when the mouse leaves the button
button.addEventListener("mouseleave", function () {
    console.log("Mouse left the button");
});

// Runs while the mouse moves over the button
button.addEventListener("mousemove", function () {
    console.log("Mouse moving...");
});


// =========================
// KEYBOARD EVENTS
// =========================

// Runs when a key is pressed in the name input
nameInput.addEventListener("keydown", function () {
    console.log("A key was pressed.");
});

// Runs when a key is released
nameInput.addEventListener("keyup", function () {
    console.log("Key released.");
});

// Displays the key that was pressed
nameInput.addEventListener("keydown", function (event) {
    console.log("You pressed:", event.key);
});

// Displays the current text
nameInput.addEventListener("input", function (event) {
    console.log("Current text:", event.target.value);
});


// =========================
// FORM EVENTS
// =========================

// Runs when the name input gains focus
nameInput.addEventListener("focus", function () {
    console.log("Name input is focused.");
});

// Runs when the name input loses focus
nameInput.addEventListener("blur", function () {
    console.log("Name input lost focus.");
});

// Runs when the value changes and loses focus
nameInput.addEventListener("change", function (event) {
    console.log("Final value:", event.target.value);
});


// =========================
// NAME VALIDATION
// =========================

nameInput.addEventListener("input", function (event) {

    const value = event.target.value;

    if (value.length < 2) {
        console.log("Name must be at least 2 characters.");
    } else {
        console.log("Valid name.");
    }

});


// =========================
// EMAIL VALIDATION
// =========================

emailInput.addEventListener("input", function (event) {

    const value = event.target.value;

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(value)) {
        console.log("Invalid email.");
    } else {
        console.log("Valid email.");
    }

});


// =========================
// FORM SUBMISSION
// =========================

form.addEventListener("submit", function (event) {

    // Prevent page refresh
    event.preventDefault();

    const name = nameInput.value;
    const email = emailInput.value;

    console.log("Name:", name);
    console.log("Email:", email);

    console.log("Form submitted successfully!");

    // Clear the form
    form.reset();

});


// =========================
// EVENT OBJECT
// =========================

// Listen for clicks anywhere on the page
document.addEventListener("click", function (event) {

    // Element that was clicked
    console.log("Target:", event.target);

    // Element with the event listener
    console.log("Current Target:", event.currentTarget);

    // Event type
    console.log("Type:", event.type);

    // Mouse position
    console.log("Position:", event.clientX, event.clientY);

});


// =========================
// EVENT BUBBLING
// =========================

// Create the grandparent
const grandparent = document.createElement("div");
grandparent.textContent = "Grandparent";
grandparent.style.padding = "30px";
grandparent.style.backgroundColor = "lightblue";
grandparent.style.marginTop = "20px";

// Create the parent
const parent = document.createElement("div");
parent.textContent = "Parent";
parent.style.padding = "30px";
parent.style.backgroundColor = "lightgreen";
parent.style.marginTop = "10px";

// Create the child
const child = document.createElement("div");
child.textContent = "Child";
child.style.padding = "30px";
child.style.backgroundColor = "lightcoral";
child.style.marginTop = "10px";

// Nest the elements
parent.appendChild(child);
grandparent.appendChild(parent);

// Add to page
document.body.appendChild(grandparent);


// =========================
// EVENT BUBBLING LISTENERS
// =========================

grandparent.addEventListener("click", function () {
    console.log("Grandparent clicked");
});

parent.addEventListener("click", function () {
    console.log("Parent clicked");
});

child.addEventListener("click", function () {
    console.log("Child clicked");
});


// =========================
// EVENT DELEGATION
// =========================

// Create a heading
const heading = document.createElement("h2");
heading.textContent = "My Favorite Fruits";

// Create a list
const list = document.createElement("ul");

// Array of fruits
const fruits = ["Apple", "Banana", "Orange", "Mango"];

// Add fruits to the list
fruits.forEach(function (fruit) {

    const li = document.createElement("li");
    li.textContent = fruit;

    list.appendChild(li);

});

// Add heading and list to the page
document.body.appendChild(heading);
document.body.appendChild(list);

// Event delegation
list.addEventListener("click", function (event) {

    if (event.target.matches("li")) {
        console.log("You clicked:", event.target.textContent);
    }

});

// Add another fruit dynamically
const newFruit = document.createElement("li");
newFruit.textContent = "Pineapple";

list.appendChild(newFruit);