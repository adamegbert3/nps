// import { getParkData, parkInfoLinks } from "./parkService.mjs";
// import "../css/style.css";
// import "../css/home.css";
import setHeaderFooter from "./setHeaderFooter.mjs";
import { mediaCardTemplate } from "./templates.mjs";
import {getParkData, getInfoLinks, park} from "./wrongparkService.mjs";



function setParkIntro(data) {
  document.querySelector(".intro").innerHTML = `<h1>${data.fullName}</h1><p>${data.description}</p>`;
}



function setParkInfo(data) {
const buildCardsHTML = data.map(mediaCardTemplate)
document.querySelector(".info").innerHTML = buildCardsHTML.join("");
}

// setParkInfo(parkInfoLinks);

async function init() {
  let parkData
  try {
    const parkData = await getParkData();
    setHeaderFooter(parkData);
    setParkIntro(parkData);
    const links = getInfoLinks(parkData.images)
    setParkInfo(links)
  } catch (error) {
    console.error("Error initializing the app:", error);
  }
}


init();