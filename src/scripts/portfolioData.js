// portfolio data

/* project object format
  {name: "",
  link: "",
  description: "",
  lastUpdated: "",
  image: "",}, 
*/

const projectList = [
  {name: "Battleships",
  link: "https://vlad-xd.github.io/odin-battleship/",
  description: "Built a Battleship-style game in JavaScript, structuring code into modules and using the Jest framework to drive development through automated tests.",
  lastUpdated: "2025-11-14",
  image: "",}, 

  {name: "Weather App",
  link: "https://vlad-xd.github.io/odin-weather-app/",
  description: "Developed a single-page weather forecast application employing the Visual Crossing Weather API, demonstrating asynchronous data fetching and API integration.",
  lastUpdated: "2025-10-15",
  image: "",}, 

  {name: "Donation Form",
  link: "https://vlad-xd.github.io/odin-form-validation/",
  description: "Built a single-page donation form featuring client-side validation using the Form Validation API. Configured Webpack for bundling, linting, and formatting to maintain code quality.",
  lastUpdated: "2025-10-05",
  image: "",}, 

  {name: "Expression Calculator",
  link: "https://vlad-xd.github.io/Expression-Calculator/",
  description: "Applied concepts learned in programming languages course to create a numerical expression calculator utilizing a recursive descent parser.",
  lastUpdated: "2025-07-09",
  image: "",}, 

  {name: "Tic-Tac-Toe",
  link: "https://vlad-xd.github.io/odin-tic-tac-toe/",
  description: "Website implementing a tic-tac-toe game for 2 two players. The intent of the project is to demonstrate understanding of factory functions and the module pattern in JavaScript.",
  lastUpdated: "2025-04-25",
  image: "",}, 

  {name: "Restaurant Homepage",
  link: "https://vlad-xd.github.io/odin-restaurant-page/",
  description: "Utilized knowledge of modules, npm package manager, and Webpack to create a dynamically rendered website for a fictional restaurant.",
  lastUpdated: "2025-04-13",
  image: "",}, 

  {name: "Book Library",
  link: "https://vlad-xd.github.io/odin-library/",
  description: "Website that employs JavaScript classes  to produce a simple library app displaying owned books.",
  lastUpdated: "2025-04-04",
  image: "",}, 

  {name: "Calculator",
  link: "https://vlad-xd.github.io/odin-calculator/",
  description: "Simple calculator tool, allowing operation of two numbers at a time. The website utilizes JavaScript to implement the logic of the calculator and update the display element.",
  lastUpdated: "2025-05-18",
  image: "",},
  
  ]

  // loop to add image links to project objects
  for (const project of projectList){
    // update title ro remove spaces
    const fixedName = project.name.replace(" ", "");
    const filename = `./assets/img/${fixedName}.png`;
    project.image = filename;
  }

export {projectList};
