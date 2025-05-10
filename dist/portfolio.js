/*
 * ATTENTION: The "eval" devtool has been used (maybe by default in mode: "development").
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./scripts/portfolio.js":
/*!******************************!*\
  !*** ./scripts/portfolio.js ***!
  \******************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var _portfolioData_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./portfolioData.js */ \"./scripts/portfolioData.js\");\n// variable initialization\nconst mobileScreenMediaQuery = \"(max-width: 600px)\";\n\n// import portfolio data\n\n\n// create media query list for screen size query\nconst screenQuery = window.matchMedia(mobileScreenMediaQuery);\n\n// add event listener for screen query change\nscreenQuery.addEventListener(\"change\", () => {\n  // remove mobile display screen\n  projectMobileDisplay.remove();\n\n  // deactivate current selection when changing to mobile layout\n  if (screenQuery.matches){\n    projectTracker.deactivateCurrent();\n  } else{\n     // provide default selection (first project element) if no current selection\n    if(projectTracker.empty()){\n      document.querySelector(\"div.project\").click();\n    }\n  }\n\n})\n\n// find project sidebar container element\nconst projectSidebar = document.querySelector(\"div.sidebar-container\");\n\n// create project display object holding all elements of project container element using IIFE\nconst projectDisplay = (function() {\n  const container = document.querySelector(\"div.project-container\");\n  const image = document.querySelector(\"div.project-container img\");\n  const overlay = document.querySelector(\"div.project-container div.image-overlay\");\n  const title = document.querySelector(\"div.project-container h1.title\");\n  const date = document.querySelector(\"div.project-container p.date\");\n  const description = document.querySelector(\"div.project-container p.description\");\n \n  // when display image is clicked, go to corresponding project\n  image.addEventListener(\"click\", () => {\n    projectTracker.gotoCurrent();\n  })\n\n  // prevent overlay from stopping user from going to project link\n  overlay.addEventListener(\"click\", () => {\n    projectTracker.gotoCurrent();\n  })\n\n  // updateInfo: updates info of display element\n  // Parameters: object project\n  // Return: N/A\n  const updateInfo = (project) => {\n    image.setAttribute(\"src\", project.image)\n    title.textContent = project.name;\n    date.textContent = project.lastUpdated;\n    description.textContent = project.description;\n  }\n\n  return {updateInfo};\n\n})();\n\n// create project display object for mobile layout\nconst projectMobileDisplay = (function() {\n  const container = document.createElement(\"div\");\n  container.classList.add(\"mobile-project-container\");\n\n  const image = document.createElement(\"img\");\n  // when display image is clicked, go to corresponding project\n  image.addEventListener(\"click\", () => {\n    projectTracker.gotoCurrent();\n  })\n  container.appendChild(image);\n\n  const overlay = document.createElement(\"div\");\n  overlay.classList.add(\"image-overlay\");\n  // prevent overlay from stopping user from going to project link\n  overlay.addEventListener(\"click\", () => {\n    projectTracker.gotoCurrent();\n  })\n\n  const overlayText = document.createElement(\"p\");\n  overlayText.textContent = \"click to visit project\";\n  overlayText.classList.add(\"overlay-text\");\n  overlay.appendChild(overlayText);\n  container.appendChild(overlay);\n\n  const title = document.createElement(\"h1\");\n  title.classList.add(\"title\");\n  container.appendChild(title);\n\n  const dateContainer = document.createElement(\"div\");\n  dateContainer.classList.add(\"date-container\");\n\n  const datePrecursor = document.createElement(\"p\");\n  datePrecursor.textContent = \"Last updated:\";\n\n  const date = document.createElement(\"p\");\n  date.classList.add(\"date\");\n\n  dateContainer.appendChild(datePrecursor);\n  dateContainer.appendChild(date);\n  container.appendChild(dateContainer);\n\n  const description = document.createElement(\"p\");\n  description.classList.add(\"description\");\n  container.appendChild(description);\n\n  // updateInfo: updates info of display element\n  // Parameters: object project\n  // Return: N/A\n  const updateInfo = (project) => {\n    image.setAttribute(\"src\", project.image)\n    title.textContent = project.name;\n    date.textContent = project.lastUpdated;\n    description.textContent = project.description;\n  }\n\n  // appendTo: appends mobile display element to a passed element\n  // Parameters: element parentElement\n  // Return: N/A\n  const appendTo = (parentElement) => {\n    container.remove(); //remove display from any other previous elements\n    parentElement.appendChild(container);\n    \n  }\n\n  // remove: removes mobile display element from DOM\n  // Parameters: N/A\n  // Return: N/A\n  const remove = () => {\n    container.remove();\n  }\n\n  // matches: return true if info for mobile display matches that of project\n  // Parameters: object project\n  // Return: Boolean\n  const matches = (project) => {\n    if (project.name === title.textContent &&\n        project.lastUpdated === date.textContent &&\n        project.description === description.textContent &&\n        project.image === image.getAttribute(\"src\"))\n     {\n      return true;\n    } \n\n    return false;\n  }\n\n  // exists: return true if display element is in the DOM\n  // Parameters: N/A\n  // Return: Boolean\n  const exists = () => {\n    return (document.querySelector(\"div.mobile-project-container\") ? true : false);\n  }\n\n  return {updateInfo, appendTo, remove, matches, exists};\n\n})();\n\n\n// create object to keep track of which project element is active\nconst projectTracker = (function() {\n  // initialize currentElement var to a basic element\n  const basicElement = document.createElement(\"div\");\n  let currentElement = basicElement;\n\n  function activate(projectElement) {\n    projectElement.setAttribute(\"data-active\", \"true\");\n  }\n\n  function deactivate(projectElement) {\n    projectElement.setAttribute(\"data-active\", \"false\");\n    currentElement = basicElement;\n  }\n\n  const update = (projectElement) => {\n    deactivate(currentElement);\n    currentElement = projectElement;\n    activate(currentElement);\n  }\n\n  //helper function for display elements, opens a new tab for current project\n  const gotoCurrent = () => {\n    window.open(currentElement.getAttribute(\"data-url\"));\n  }\n\n  const deactivateCurrent = () => {\n    deactivate(currentElement);\n  }\n\n  const empty = () => {\n    return (currentElement === basicElement ? true : false);\n  }\n\n  return {update, deactivate, gotoCurrent, deactivateCurrent, empty};\n})()\n\n// createProjectElement: creates a project element to place in sidebar\n// Parameters: object project\n// Return: Element\nfunction createProjectElement(project) {\n  const projectElement = document.createElement(\"div\");\n  projectElement.classList.add(\"project\");\n  projectElement.textContent = project.name;\n  projectElement.setAttribute(\"data-project\", project.name);\n  projectElement.setAttribute(\"data-active\", \"false\"); //utilized for styling reasons\n  projectElement.setAttribute(\"data-url\", project.link); //utilized to keep track of corresponding link\n\n  // update display element when clicked\n  projectElement.addEventListener(\"click\", () => {\n    // test for media query and update as appropriate\n    if (screenQuery.matches) {\n      // for mobile layout\n\n      // check if display was already being shown\n      if (projectMobileDisplay.exists() && \n          projectMobileDisplay.matches(project)) {\n        // if display was being shown, hide it\n        projectMobileDisplay.remove();  \n        projectTracker.deactivate(projectElement);\n      } else {\n        // otherwise, show display\n        projectMobileDisplay.appendTo(projectElement);\n        projectMobileDisplay.updateInfo(project);\n        // we updated desktop display in case a media screen query occurs: we want to show currently active project\n        projectDisplay.updateInfo(project); \n        projectTracker.update(projectElement);\n      }\n    } else {\n      // for desktop layout\n      projectDisplay.updateInfo(project);\n      projectTracker.update(projectElement);\n    }\n  })\n\n  return projectElement;\n}\n\n// createProjectElements: creates project elements out of a project list and places in sidebar\n// Parameters: [object] projectList\n// Return: N/A\nfunction createProjectElements(projectList) {\n  for (const project of projectList) {\n    projectSidebar.appendChild(createProjectElement(project));\n  }\n\n}\n\n// portfolio main code\n\n// populate element sidebar\ncreateProjectElements(_portfolioData_js__WEBPACK_IMPORTED_MODULE_0__.projectList);\n\n// show first project on page load\ndocument.querySelector(\"div.project\").click(); // click is important for properly activating project logic\n\n//check if mobile layour, click again to hide\nif (screenQuery.matches) {\n  document.querySelector(\"div.project\").click(); \n}\n\n\n\n\n//# sourceURL=webpack:///./scripts/portfolio.js?");

/***/ }),

/***/ "./scripts/portfolioData.js":
/*!**********************************!*\
  !*** ./scripts/portfolioData.js ***!
  \**********************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   projectList: () => (/* binding */ projectList)\n/* harmony export */ });\n// portfolio data\n\n/* project object format\n  {name: \"\",\n  link: \"\",\n  description: \"\",\n  lastUpdated: \"\",}, \n*/\n\nconst projectList = [\n  {name: \"Tic-Tac-Toe\",\n  link: \"https://vlad-xd.github.io/odin-tic-tac-toe/\",\n  description: \"Website implementing a tic-tac-toe game for 2 two players. The intent of the project is to demonstrate understanding of factory functions and the module pattern in JavaScript.\",\n  lastUpdated: \"2025-04-25\",\n  image: \"\",}, \n\n  {name: \"Restaurant Homepage\",\n  link: \"https://vlad-xd.github.io/odin-restaurant-page/\",\n  description: \"Utilized knowledge of modules, npm package manager, and Webpack to create a dynamically rendered website for a fictional restaurant.\",\n  lastUpdated: \"2025-04-13\",\n  image: \"\",}, \n\n  {name: \"Book Library\",\n  link: \"https://vlad-xd.github.io/odin-library/\",\n  description: \"Website that employs JavaScript classes  to produce a simple library app displaying owned books.\",\n  lastUpdated: \"2025-04-04\",\n  image: \"\",}, \n  \n  ]\n\n  // loop to add image links to project objects\n  for (const project of projectList){\n    // update title ro remove spaces\n    const fixedName = project.name.replace(\" \", \"\");\n    const filename = `./assets/img/${fixedName}.png`;\n    project.image = filename;\n  }\n\n\n\n\n//# sourceURL=webpack:///./scripts/portfolioData.js?");

/***/ })

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	var __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		var cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = __webpack_module_cache__[moduleId] = {
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/define property getters */
/******/ 	(() => {
/******/ 		// define getter functions for harmony exports
/******/ 		__webpack_require__.d = (exports, definition) => {
/******/ 			for(var key in definition) {
/******/ 				if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 					Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 				}
/******/ 			}
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	(() => {
/******/ 		__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop))
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	(() => {
/******/ 		// define __esModule on exports
/******/ 		__webpack_require__.r = (exports) => {
/******/ 			if(typeof Symbol !== 'undefined' && Symbol.toStringTag) {
/******/ 				Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 			}
/******/ 			Object.defineProperty(exports, '__esModule', { value: true });
/******/ 		};
/******/ 	})();
/******/ 	
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module can't be inlined because the eval devtool is used.
/******/ 	var __webpack_exports__ = __webpack_require__("./scripts/portfolio.js");
/******/ 	
/******/ })()
;