// import css for webpack
import "../assets/fonts/Inter/inter.css";
import "../css/normalize.css";
import "../css/reset.css";
import "../css/common-styles.css";
import "../css/portfolio-style.css";

//import fallback portfolio data
import {projectList as projectListFallback} from "./portfolioData.js";

// variable initialization
const mobileScreenMediaQuery = "(max-width: 600px)";
let projectList = [];
const serverURL = "https://portfolio-server-production-8ca7.up.railway.app/projectList";

// fetch portfolio data from server
// used XMLHttpRequest instead of fetch because I wanted the request to be synchronous

// 1. Create a new XMLHttpRequest object
let xhr = new XMLHttpRequest();

// 2. Configure it: GET-request for the URL 
xhr.open("GET", serverURL, false);

// 3. Send the request over the network
try {
  xhr.send();

// 4. This will be called after the response is received
  if (xhr.status === 200) { // analyze HTTP status of the response
        projectList = JSON.parse(xhr.response);
  } else { // utilize fallback data
    projectList = projectListFallback;
  }
} catch (err) {
  projectList = projectListFallback;
}


// import extras function
import {activateExtrasFromLocal} from "./extrasData.js";

// create media query list for screen size query
const screenQuery = window.matchMedia(mobileScreenMediaQuery);

// add event listener for screen query change
screenQuery.addEventListener("change", () => {
  // remove mobile display screen
  projectMobileDisplay.remove();

  // deactivate current selection when changing to mobile layout
  if (screenQuery.matches){
    projectTracker.deactivateCurrent();
  } else{
     // provide default selection (first project element) if no current selection
    if(projectTracker.empty()){
      document.querySelector("div.project").click();
    }
  }

})

// find project sidebar container element
const projectSidebar = document.querySelector("div.sidebar-container");

// create project display object holding all elements of project container element using IIFE
const projectDisplay = (function() {
  const container = document.querySelector("div.project-container");
  const image = document.querySelector("div.project-container img");
  const overlay = document.querySelector("div.project-container div.image-overlay");
  const title = document.querySelector("div.project-container h1.title");
  const date = document.querySelector("div.project-container p.date");
  const description = document.querySelector("div.project-container p.description");
 
  // when display image is clicked, go to corresponding project
  image.addEventListener("click", () => {
    projectTracker.gotoCurrent();
  })

  // prevent overlay from stopping user from going to project link
  overlay.addEventListener("click", () => {
    projectTracker.gotoCurrent();
  })

  // updateInfo: updates info of display element
  // Parameters: object project
  // Return: N/A
  const updateInfo = (project) => {
    image.setAttribute("src", project.image)
    title.textContent = project.name;
    date.textContent = project.lastUpdated;
    description.textContent = project.description;
  }

  return {updateInfo};

})();

// create project display object for mobile layout
const projectMobileDisplay = (function() {
  const container = document.createElement("div");
  container.classList.add("mobile-project-container");

  const image = document.createElement("img");
  // when display image is clicked, go to corresponding project
  image.addEventListener("click", () => {
    projectTracker.gotoCurrent();
  })
  container.appendChild(image);

  const overlay = document.createElement("div");
  overlay.classList.add("image-overlay");
  // prevent overlay from stopping user from going to project link
  overlay.addEventListener("click", () => {
    projectTracker.gotoCurrent();
  })

  const overlayText = document.createElement("p");
  overlayText.textContent = "click to visit project";
  overlayText.classList.add("overlay-text");
  overlay.appendChild(overlayText);
  container.appendChild(overlay);

  const title = document.createElement("h1");
  title.classList.add("title");
  container.appendChild(title);

  const dateContainer = document.createElement("div");
  dateContainer.classList.add("date-container");

  const datePrecursor = document.createElement("p");
  datePrecursor.textContent = "Last updated:";

  const date = document.createElement("p");
  date.classList.add("date");

  dateContainer.appendChild(datePrecursor);
  dateContainer.appendChild(date);
  container.appendChild(dateContainer);

  const description = document.createElement("p");
  description.classList.add("description");
  container.appendChild(description);

  // updateInfo: updates info of display element
  // Parameters: object project
  // Return: N/A
  const updateInfo = (project) => {
    image.setAttribute("src", project.image)
    title.textContent = project.name;
    date.textContent = project.lastUpdated;
    description.textContent = project.description;
  }

  // appendTo: appends mobile display element to a passed element
  // Parameters: element parentElement
  // Return: N/A
  const appendTo = (parentElement) => {
    container.remove(); //remove display from any other previous elements
    parentElement.appendChild(container);
    
  }

  // remove: removes mobile display element from DOM
  // Parameters: N/A
  // Return: N/A
  const remove = () => {
    container.remove();
  }

  // matches: return true if info for mobile display matches that of project
  // Parameters: object project
  // Return: Boolean
  const matches = (project) => {
    if (project.name === title.textContent &&
        project.lastUpdated === date.textContent &&
        project.description === description.textContent &&
        project.image === image.getAttribute("src"))
     {
      return true;
    } 

    return false;
  }

  // exists: return true if display element is in the DOM
  // Parameters: N/A
  // Return: Boolean
  const exists = () => {
    return (document.querySelector("div.mobile-project-container") ? true : false);
  }

  return {updateInfo, appendTo, remove, matches, exists};

})();


// create object to keep track of which project element is active
const projectTracker = (function() {
  // initialize currentElement var to a basic element
  const basicElement = document.createElement("div");
  let currentElement = basicElement;

  function activate(projectElement) {
    projectElement.setAttribute("data-active", "true");
  }

  function deactivate(projectElement) {
    projectElement.setAttribute("data-active", "false");
    currentElement = basicElement;
  }

  const update = (projectElement) => {
    deactivate(currentElement);
    currentElement = projectElement;
    activate(currentElement);
  }

  //helper function for display elements, opens a new tab for current project
  const gotoCurrent = () => {
    window.open(currentElement.getAttribute("data-url"));
  }

  const deactivateCurrent = () => {
    deactivate(currentElement);
  }

  const empty = () => {
    return (currentElement === basicElement ? true : false);
  }

  return {update, deactivate, gotoCurrent, deactivateCurrent, empty};
})()

// createProjectElement: creates a project element to place in sidebar
// Parameters: object project
// Return: Element
function createProjectElement(project) {
  const projectElement = document.createElement("div");
  projectElement.classList.add("project");
  projectElement.textContent = project.name;
  projectElement.setAttribute("data-project", project.name);
  projectElement.setAttribute("data-active", "false"); //utilized for styling reasons
  projectElement.setAttribute("data-url", project.link); //utilized to keep track of corresponding link

  // update display element when clicked
  projectElement.addEventListener("click", () => {
    // test for media query and update as appropriate
    if (screenQuery.matches) {
      // for mobile layout

      // check if display was already being shown
      if (projectMobileDisplay.exists() && 
          projectMobileDisplay.matches(project)) {
        // if display was being shown, hide it
        projectMobileDisplay.remove();  
        projectTracker.deactivate(projectElement);
      } else {
        // otherwise, show display
        projectMobileDisplay.appendTo(projectElement);
        projectMobileDisplay.updateInfo(project);
        // we updated desktop display in case a media screen query occurs: we want to show currently active project
        projectDisplay.updateInfo(project); 
        projectTracker.update(projectElement);
      }
    } else {
      // for desktop layout
      projectDisplay.updateInfo(project);
      projectTracker.update(projectElement);
    }
  })

  return projectElement;
}

// createProjectElements: creates project elements out of a project list and places in sidebar
// Parameters: [object] projectList
// Return: N/A
function createProjectElements(projectList) {
  for (const project of projectList) {
    projectSidebar.appendChild(createProjectElement(project));
  }

}

// activateScroll: adds functionality to project container scroll buttons
// Parameters: element wrapper
// Return: N/A
function activateScroll(wrapper) {
  // get elements from DOM
  const content = document.querySelector(".sidebar-container");
  const btnTop = document.querySelector(".scroll-up");
  const btnBottom = document.querySelector(".scroll-down");

  let scrollInterval = null;
  const SCROLL_SPEED = 1.5;

  function startScroll(direction) {
    stopScroll();
    scrollInterval = setInterval(() => {
      content.scrollTop += direction * SCROLL_SPEED;
      updateButtons(); 
    }, 10);
  }

  function stopScroll() {
    if (scrollInterval) {
      clearInterval(scrollInterval);
      scrollInterval = null;
    }
  }

 function updateButtons() {

    const atTop = content.scrollTop <= 0;
    const atBottom =
      Math.ceil(content.scrollTop + content.clientHeight) >= content.scrollHeight;
    
    // Toggle the hidden class 
    if (atTop) {
      btnTop.classList.add('hidden-scroll');
    } else {
      btnTop.classList.remove('hidden-scroll');
    }

    if (atBottom) {
      btnBottom.classList.add('hidden-scroll');
    } else {
      btnBottom.classList.remove('hidden-scroll');
    }
  }

  // Hover scroll
  btnTop.addEventListener('mouseenter', (e) => { 
    startScroll(-1*SCROLL_SPEED);
    e.preventDefault;});
  btnTop.addEventListener('mouseleave', (e) => {
    stopScroll();
    e.preventDefault});

  btnBottom.addEventListener('mouseenter', (e) => {
    startScroll(SCROLL_SPEED);
    e.preventDefault;});
  btnBottom.addEventListener('mouseleave', (e) => {
    stopScroll();
    e.preventDefault});

  // Mobile press scroll
  btnTop.addEventListener('touchstart', (e) => startScroll(-1*SCROLL_SPEED));
  btnTop.addEventListener('touchend', stopScroll);

  btnBottom.addEventListener('touchstart', (e) => startScroll(SCROLL_SPEED));
  btnBottom.addEventListener('touchend', stopScroll);

  // Click scroll (for mobile + fallback)
  btnTop.addEventListener('click', () => {
    content.scrollTop -= SCROLL_SPEED;
    updateButtons();
  });

  btnBottom.addEventListener('click', () => {
    content.scrollTop += SCROLL_SPEED;
    updateButtons();
  });

  // Update button visibility on load + on manual scroll (if any)
  updateButtons();
  content.addEventListener('scroll', updateButtons);

  }

// portfolio main code

// populate element sidebar
createProjectElements(projectList);

// show first project on page load
document.querySelector("div.project").click(); // click is important for properly activating project logic

//check if mobile layout, click again to hide
if (screenQuery.matches) {
  document.querySelector("div.project").click(); 
}

// add scroll  functionality
const wrapper = document.querySelector(".sidebar");
activateScroll(wrapper);

// activate any extras that are stored in localStorage
activateExtrasFromLocal();
