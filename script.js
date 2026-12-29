
// Welcome message
console.log("Welcome to Sai Gopi's Portfolio!");

// Display message when website loads
window.addEventListener("load", function () {
    console.log("Portfolio loaded successfully!");
});

// Navigation link click message
const navLinks = document.querySelectorAll(".nav-links a");

navLinks.forEach(function (link) {
    link.addEventListener("click", function () {
        console.log("You clicked: " + link.textContent);
    });
});

// Current year in footer
const footer = document.querySelector("footer p");

footer.textContent =
    "© " + new Date().getFullYear() +
    " Sai Gopi | Developer Portfolio";
