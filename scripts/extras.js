// import css for webpack
import "../assets/fonts/Inter/inter.css";
import "../css/normalize.css";
import "../css/reset.css";
import "../css/common-styles.css";
import "../css/extras-style.css";

// import package to easily allow us to parse svg into an element object 
import {parseSync} from 'svgson';

// variable initialization
const mobileScreenMediaQuery = "(max-width: 600px)";
const mobileButtonSvgText = [`<svg xmlns="http://www.w3.org/2000/svg" width="72" height="72" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round" class="feather feather-chevron-down"><polyline points="6 9 12 15 18 9"></polyline></svg>`];

// import extras data
import {extrasList, svgObjToElement, activateExtrasFromLocal} from "./extrasData.js";

// find content container element
let content = document.querySelector("div#content");

// create media query list for screen size query
const screenQuery = window.matchMedia(mobileScreenMediaQuery);

// render mobile or regular (desktop) layout as necessary per media query
screenQuery.addEventListener("change", () => {
  // clear current screen content
  while (content.firstChild) {
    content.removeChild(content.firstChild);
  }

  // render screen based on appropriate media size
  if (screenQuery.matches){
    renderExtrasMobile(extrasList);
  } else{
    renderExtras(extrasList);
    }
  })

// create preview object for desktop layout
const previewObj = function(){
  // create an element for the preview object
  const previewDiv = document.createElement("div");
  previewDiv.classList.add("preview");
  previewDiv.setAttribute("data-hidden", "true");

  const labelElement = document.createElement("h1");
  labelElement.classList.add("label");

  const flavorTextElement = document.createElement("p");
  flavorTextElement.classList.add("flavor-text");

  previewDiv.append(labelElement, flavorTextElement)

  // function to get element
  const getElement = () => {
    return previewDiv;
  }

  // function that shows element utilizing passed string values for label and flavor text
  const showElement = (label, flavorText) => {
    labelElement.textContent = label;
    flavorTextElement.textContent = flavorText;
    previewDiv.setAttribute("data-hidden", "false");
  }

  // function to hide element
  const hideElement = () => {
    previewDiv.setAttribute("data-hidden", "true");
  }


  return {getElement, showElement, hideElement};
}();

// makeMobileElement: returns mobile element for passed extra object
// Parameters: Object extra
// Return: Element
function makeMobileElement(extra) {
  const mobileElement = document.createElement("div");
  mobileElement.classList.add("mobile-extra-container");

  const labelButton = document.createElement("div");
  labelButton.classList.add("mobile-label-btn");
  // add attribute to indicate whether user has pressed label button or not
  labelButton.setAttribute("data-active", "false");

  const labelContainer = document.createElement("div");
  labelContainer.classList.add("label-container");
  
  const label = document.createElement("h1");
  label.textContent = extra.label;
  labelContainer.appendChild(label);

  const labelButtonSvg = svgObjToElement(parseSync(mobileButtonSvgText));
  // add attribute to indicate whether user has pressed label button or not
  labelButtonSvg.setAttribute("data-active", "false");

  labelContainer.appendChild(labelButtonSvg);

  labelButton.appendChild(labelContainer);

  const flavorTextBox = document.createElement("div");
  flavorTextBox.classList.add("mobile-flavor-text");
  flavorTextBox.textContent = extra.flavorText;
  // add attribute to indicate whether user has pressed label button or not
  flavorTextBox.setAttribute("data-active", "false");

  // add event listener to check if user has clicked label button
  labelButton.addEventListener("click", () => {
    // check if user has already pressed label button
    if (labelButton.getAttribute("data-active") === "false"){
      labelButton.setAttribute("data-active", "true");
      flavorTextBox.setAttribute("data-active", "true");
      labelButtonSvg.setAttribute("data-active", "true");
    } else {
      labelButton.setAttribute("data-active", "false");
      flavorTextBox.setAttribute("data-active", "false");
      labelButtonSvg.setAttribute("data-active", "false");
    }
  })

  mobileElement.append(extra.svg, labelButton, flavorTextBox);

  return mobileElement;
}


// renderExtras: inserts extras from extras list on page
// Parameters: [Object] extrasList
// Return: N/A
function renderExtras(extrasList) {
  // insert extra svgs into DOM
  for (const extra of extrasList) {

    content.appendChild(extra.svg);
    
    // event listener for when user hovers over extra svg
    extra.svg.addEventListener("mouseenter", () => {
      previewObj.showElement(extra.label,extra.flavorText);
    })

    // event listener for when user hovers out of extra svg
    extra.svg.addEventListener("mouseleave", () => {
      previewObj.hideElement();
    })

  }

  // insert preview element into DOM
  content.appendChild(previewObj.getElement());
  
}

// renderExtrasMobile: inserts extras from extras list on mobile layout page
// Parameters: [Object] extrasList
// Return: N/A
function renderExtrasMobile(extrasList) {
  // insert extra svgs into DOM
  for (const extra of extrasList) {

    content.appendChild(makeMobileElement(extra));

  }
}

// toggleExtrasSVGFromLocal: reads localStorage and toggles data-active class of svg if found in localStorage
// Parameters: [Object] extrasList
// Return: N/A
function toggleExtrasSVGFromLocal(extrasList){
  for (const key in localStorage) {
    // skip built in properties
    if(localStorage.hasOwnProperty(key)){
        // loop through extras list aand see if key has a match
        for (const extra of extrasList) {
          //if key has a match, toggle the SVG
          console.log(extra.key);
          if (extra.key === key) {
            extra.toggleSvg();
          }
        }
    }
  }
}

// extras main code

// check initial layout media query and render as necessary
if (screenQuery.matches){
  renderExtrasMobile(extrasList);
} else {
  renderExtras(extrasList);
}

// check if any extras have been activated and stored in localStorage
toggleExtrasSVGFromLocal(extrasList);

// activate any extras that are stored in localStorage
activateExtrasFromLocal();


