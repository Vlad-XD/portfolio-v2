// portfolio data

/* project object format
  {name: "",
  link: "",
  description: "",
  lastUpdated: "",}, 
*/

const projectList = [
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
  
  ]

  // loop to add image links to project objects
  for (const project of projectList){
    // update title ro remove spaces
    const fixedName = project.name.replace(" ", "");
    const filename = `./assets/img/${fixedName}.png`;
    project.image = filename;
  }

export {projectList};
