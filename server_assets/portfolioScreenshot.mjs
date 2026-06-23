// script to run on Node.js server to take preview screenshot of projects
import captureWebsite from 'capture-website';
import {projectList} from "./portfolioData.js";

for (const project of projectList){
  // update title ro remove spaces
  const fixedName = project.name.replace(" ", "");
  const filename = `dist/assets/img/screenshots/${fixedName}.png`;
  await captureWebsite.file(project.link, filename,{
    launchOptions: {
      args: [
        '--no-sandbox',
        '--disable-setuid-sandbox'
      ]
    }
  });
}

