// ===============================
// MOBILE MENU
// ===============================

const menuIcon = document.getElementById("menuIcon");
const navLinks = document.getElementById("navLinks");


// Menu button click

menuIcon.addEventListener("click", function () {

    navLinks.classList.toggle("active");

});


// ===============================
// MENU LINK CLICK
// ===============================

const links = document.querySelectorAll(".nav-links a");

links.forEach(function (link) {

    link.addEventListener("click", function () {

        navLinks.classList.remove("active");

    });

});