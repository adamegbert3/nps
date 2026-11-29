export function parkInfoTemplate(info) {
  return `<a href="/" class="hero-banner__title">${info.name}</a>
  <p class="hero-banner__subtitle">
    <span>${info.designation}</span>
    <span>${info.states}</span>
  </p>`;
}

export function mediaCardTemplate(info) {
  return `<div class="media-card">
    <a href="${info.link}">
      <img src="${info.image}" alt="${info.name}">
      <h3>${info.name}</h3>
    </a>
    <p>${info.description}</p>
    </div>`
}

export function alertTemplate(alert) {
  let alertType = "";
  switch (alert.category) {
    case "Park Closure":
      alertType = "closure";
      break;
      default:
        alertType = alert.category.toLowerCase();
  }

  return `<li class="alert">
  <svg class="icon" focusable="false" aria-hidden="true">
    <use xlink:href="/images/sprite.symbol.svg#alert-${alertType}"></use>
  </svg>
  <div>
    <h3 class="alert-${alertType}">${alert.title}</h3>
    <p>${alert.description}</p>
  </div></li>`
}

export function visitorCenterTemplate(visitorCenter) {
  return `<li>

  <h3><a href="visitor-center.html?id=${visitorCenter.id}">${visitorCenter.name}</a></h3>
  </li>`;
}

    export function vcInfoTemplate(info) {
        const img = info.images[0];
        return `<figure>
        <img src="${img.url}" alt="${img.altText}">
        <figcaption>${img.credit}</figcaption>
      </figure>
      <p>${info.description}</p>`;
    }
    export function vcAddressTemplate(data) {
      return `<section> <h3>${data.type} Address</h3> <address>
      <p>${data.line1}</p>
      <p>${data.city}, ${data.stateCode} ${data.postalCode}</p>
      </address> </section>`;
    }
    export function vcAmenityTemplate(data) {
      return `<li>${data}</li>`;

    }
    export function vcDirectionsTemplate(data) {
      return `<p>${data}</p>`;
    }

    export function vcContactTemplate(data) {
      return `<section class="vc-contact-email"> <h3>Email</h3> <a href="email:${data.emailAddresses[0].emailAddress}">Send a Email</a> </section>
      <section class="vc-contact-phone"> <h3>Phone</h3> <a href="${data.phoneNumbers[0].phoneNumber}">Call us</a> </section>`;
    }

    export function vcImageTemplate(data) {
      return `<li><img src="${data.url}" alt="${data.altText}"></li>`;
    }

    export function vcAddressesListTemplate(data) {
    const physical = data.find((address) => address.type === "Physical");
    const mailing = data.find((address) => address.type === "Mailing");
    let html = vcAddressTemplate(physical);
    if (mailing) {
        html += vcAddressTemplate(mailing);
    }
    return html;
    }




export function footerTemplate(info) {
  const mailing = getMailingAddress(info.addresses);
  const voice = getVoicePhone(info.contacts.phoneNumbers)
//   I couldn't find out how to dynamically change contact info to all caps so I just hand typed it in all caps.
  return `<section class="contact">
  <h3>CONTACT INFO</h3>
  <h4>Mailing Address:</h4>
  <div><p>${mailing.line1}</p>
  <p>${mailing.city}, ${mailing.stateCode} ${mailing.postalCode}</p></div>
  <h4>Phone:</h4>
  <p>${voice}</p>
  </section>`;
}

function getMailingAddress(addresses) {
  return addresses.find((address) => address.type === "Mailing");
}

function getVoicePhone(numbers){
  const voice = numbers.find((voice) => voice.type === "Voice");
  return voice.phoneNumber

}