"use strict";

const sections = document.querySelectorAll("section");

//Tager fat om browservinduet og lytter efter scroll
window.onscroll = () => {
  sections.forEach((sec) => {
    let scrollDistance = window.scrollY;
    let secDistance = sec.offsetTop;
    if (scrollDistance >= secDistance) {
      sec.classList.add("show-animate");
    } else {
      sec.classList.remove("show-animate");
    }
  });
};

const section0ne = document.querySelector(".sec1");

if (section0ne) {
  section0ne.addEventListener("mouseover", function () {
    this.classList.add("scale");
  });

  section0ne.addEventListener("mouseout", function () {
    this.classList.remove("scale");
  });
}

const getHorseImg = document.getElementById("horseElem");
const getBearImg = document.getElementById("bearElem");
const getDogImg = document.getElementById("dogElem");

const soundHorse = new Audio();
soundHorse.src = "../sound/horse-neigh.mp3";

const soundBear = new Audio();
soundBear.src = "../sound/bear.mp3";

const soundDog = new Audio();
soundDog.src = "../sound/dog-barking.mp3";

// Lyd + animation i samme klik
function bindClick(elem, audio, cls) {
  if (!elem) return;
  elem.addEventListener("click", function () {
    // Toggle animation
    this.classList.toggle(cls);
    // Afspil lyd stabilt ved gentagne klik
    audio.currentTime = 0;
    audio.play().catch(() => {});
  });
}

bindClick(getDogImg, soundDog, "anim-scale");
bindClick(getBearImg, soundBear, "anim-rotate");
bindClick(getHorseImg, soundHorse, "anim-skew");

const zebraElem = document.getElementById("zebraElem");

if (zebraElem) {
  zebraElem.addEventListener("click", function () {
    this.classList.add("scale");
  });
}
