// variable initialization
const homePageURL = "./index.html";
const mobileScreenMediaQuery = "(max-width: 600px)";

// load elements from page
const logo = document.querySelector("div.logo");
const menuBtn = document.querySelector("button#menuBtn");
const hamburgerMenu = document.querySelector("nav.menu");

// create media query list for screen size query
const screenQuery = window.matchMedia(mobileScreenMediaQuery);

// add event listener to logo div element to return to home page
logo.addEventListener("click", () => {
  window.location.assign(homePageURL);
})

// add event listener to nav button to change "enabled" attribute to true/false based on click
menuBtn.addEventListener("click", () => {
  hamburgerMenu.getAttribute("data-enabled") === "true" ?
  hamburgerMenu.setAttribute("data-enabled", "false") :
  hamburgerMenu.setAttribute("data-enabled", "true");
})

// add event listener to collapse hamburger menu (change "enabled" to false) after media query changes
screenQuery.addEventListener("change", () => {
  hamburgerMenu.setAttribute("data-enabled", "false");
})