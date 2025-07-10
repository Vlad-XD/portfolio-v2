// extras data

// import package to easily allow us to parse svg into an element object 
import {parseSync} from 'svgson';

// import extras object from extra folder
import {darkmode} from "./extras/darkmode.js"
import {github} from "./extras/github.js"

const extrasList = [darkmode, github,];

// TODO: DELETE
// loop to add a couple more extras elements just to test layout
// for (let i=0; i<10; i++){
//   extrasList.push(  {label: "TEST",
//     svg: `<svg data-active="false" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="red" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="extra"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>`,
//     key: "mykey",
//     flavorText: "test object.",
//     activate: function(){localStorage.setItem("mykey", "mykey");},
//     deactivate: function(){localStorage.removeItem("mykey");},
// })
// }

// go through extras list and turn svg string text to element before exporting
// and give an event listener to activate/deactive extra
for (const extra of extrasList) {
  extra.svg = svgStringToElement(extra.svg);

  //add property to extra that allows active state of svg to be toggled
  Object.defineProperty(extra,"toggleSvg", { value: function(){
    if (extra.svg.getAttribute("data-active") === "false") {
      extra.svg.setAttribute("data-active", "true");
    } else {
      extra.svg.setAttribute("data-active", "false");
    }
  }});

  extra.svg.addEventListener("click", () => {
    //check if extra is already active
    if (extra.svg.getAttribute("data-active") === "false") {
      extra.activate();
      extra.svg.setAttribute("data-active", "true");
    } else {
      extra.deactivate();
      extra.svg.setAttribute("data-active", "false");
    }
    
  })
}

// svgObjToElement: takes parsed SVG object and returns an element w/ corresponding attributes
// Parameters: Object svgObj
// Return: Element
function svgObjToElement(svgObj) {
  //check attributes of parent
  const svgElement = document.createElementNS(svgObj.attributes.xmlns, svgObj["name"]);
  for (const attribute of Object.keys(svgObj.attributes)){
    svgElement.setAttribute(attribute, svgObj.attributes[attribute]);
  }

  // check for children
  for (const child of svgObj.children){
    const childElement = document.createElementNS(svgObj.attributes.xmlns, child.name,);
    for (const attribute of Object.keys(child.attributes)){
      childElement.setAttribute(attribute, child.attributes[attribute]);
    }
    svgElement.appendChild(childElement);
  }

  // return svg element
  return svgElement;
}

// svgStringToElement: tparses string describing SVG element and returns corresponding element
// Parameters: Object svgString
// Return: Element
function svgStringToElement(svgString) {
  // convert string to obj using imported function
  const svgObj = parseSync(svgString);
  return svgObjToElement(svgObj);
}

// activateExtrasFromLocal: read localStorage and activate any extras that are found
// Parameters:N/A
// Return: N/A
function activateExtrasFromLocal() {
  for (const key in localStorage) {
    // skip built in properties
    if(localStorage.hasOwnProperty(key)){
        // loop through extras list aand see if key has a match
        for (const extra of extrasList) {
          //if key has a match, activate the extra
          if (extra.key === key) {
            extra.activate();
          }
        }
    }
  }
}

export {extrasList, svgObjToElement, activateExtrasFromLocal};