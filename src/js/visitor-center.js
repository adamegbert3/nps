import "../css/visitor-center.css";
import "../css/style.css";
import { getParkData, getParkVisitorCenterDetails } from "./parkService.mjs";
import { vcAddressesListTemplate, vcDirectionsTemplate, vcAmenityTemplate, vcContactTemplate, vcImageTemplate } from "./templates.mjs";
import setHeaderFooter from "./setHeaderFooter.mjs";

function getParam(param) {
  const search = location.search;
  const params = new URLSearchParams(search);
  return params.get(param);
}

const id = getParam("id");
console.log(id);


async function init() {
    const parkData = await getParkData();
    const details = await getParkVisitorCenterDetails(id);
    console.log(details);
    setHeaderFooter(parkData);
    const visitorCenterName = document.querySelector(".vc-name");
    visitorCenterName.innerHTML = details.name;

    const info = document.querySelector(".vc-info > p");
    info.innerHTML = details.description;

const address = document.querySelector("#vcAddresses");
    address.insertAdjacentHTML(
    "beforeend",
    vcAddressesListTemplate(details.addresses)
    );

    const img = document.querySelector(".vc-info img");
    img.src = details.images[0].url;
    img.alt = details.images[0].altText;








    const imageCredit = document.querySelector(".vc-info figcaption");
    imageCredit.innerHTML = details.images[0].credit;

    const directions = document.querySelector("#vcDirections");

    directions.insertAdjacentHTML("beforeend", vcDirectionsTemplate(details.directionsInfo)
);
    
    const amenities = document.querySelector("#vcAmenities ul");
    amenities.innerHTML = details.amenities
      .map(vcAmenityTemplate)
      .join("");

    const contact = document.querySelector("#vcContact");
    contact.insertAdjacentHTML("beforeend", vcContactTemplate(details.contacts));

    const image = document.querySelector(".vc-gallery ul");
    image.innerHTML = details.images.map(vcImageTemplate).join("");

}


init()