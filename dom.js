console.log("JavaScript is connected!");

// Header
const header = document.getElementById("main-header");
console.log(header);

// h1
const heading = document.querySelector("h1");
console.log(heading);

// Content paragraphs
const contents = document.querySelectorAll(".content");
console.log(contents);

// Form
const form = document.getElementById("contact-form");
console.log(form);

// Email input
const email = document.getElementById("email");
console.log(email);

// Navigation items
const navItems = document.querySelectorAll("nav li");
console.log(navItems);

// First navigation link
const firstLink = document.querySelector(".nav-link");
console.log(firstLink);

// Last paragraph
const lastParagraph = document.querySelector("article p:last-of-type");
console.log(lastParagraph);

// Task 9.2 - DOM Traversing

// Header -> Nav
const nav = header.querySelector("nav");
console.log(nav);

// First nav link -> parent li
const firstNavLink = document.querySelector(".nav-link");
console.log(firstNavLink.parentElement);

// Article -> next sibling
const article = document.querySelector("article");
console.log(article.nextElementSibling);

// UL -> children
const ul = document.querySelector(".nav-list");
console.log(ul.children);

// Footer -> Body
const footer = document.querySelector("footer");
console.log(footer.parentElement);

// Task 9.3 - Modifying Content

// Change heading
const h1 = document.querySelector("h1");
console.log(h1.textContent);
h1.textContent = "Welcome to DOM!";

// Change first paragraph
const firstParagraph = document.querySelector(".content");
firstParagraph.textContent = "This paragraph was changed with JavaScript!";

// Change first link
const link = document.querySelector(".nav-link");
link.textContent = "Google";
link.href = "https://google.com";

// Change container styles
const container = document.querySelector(".container");

Object.assign(container.style, {
    backgroundColor: "#333",
    color: "white",
    padding: "30px",
    borderRadius: "10px"
});

// Task 9.4 – Adding & Removing Elements

function addNavItem(text, href) {

    const li = document.createElement("li");

    const a = document.createElement("a");

    a.textContent = text;
    a.href = href;
    a.className = "nav-link";

    li.appendChild(a);

    document.querySelector(".nav-list").appendChild(li);
}

addNavItem("Portfolio", "/portfolio");
addNavItem("Projects", "/projects");