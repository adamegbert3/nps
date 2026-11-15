export function enableNavigation() {
  const mButton = document.querySelector(".global-nav_toggle");
  const subMenuToggle = document.querySelectorAll(".global-nav__split-button__toggle");

  mButton.addEventListener("click", (ev) => {
    document.querySelector(".global-nav").classList.toggle("show");
    if (document.querySelector(".global-nav").classList.contains("show")) {
      mButton.setAttribute("aria-expanded", "true");
    } else {
      mButton.setAttribute("aria-expanded", "false");
    }
  });
  subMenuToggle.forEach((toggle) => {
    toggle.addEventListener("click", (ev) => {
      ev.currentTarget
      .closest("li")
      .querySelector(".global-nav__submenu")
      .classList.toggle("show");
      ev.currentTarget.querySelector(".icon").classList.toggle("rotate");
    });
  });
}



