"use strict";

const sections = document.querySelectorAll("section");

//Tager fat om browservinduet og lytter efter scroll
window.onscroll = () => {
  sections.forEach((sec) => {
    //Får nuværende scrollposition
    let scrollDistance = window.scrollY;

    //Afstand fra toppen af sektionen til toppen af siden
    let secDistance = sec.offsetTop;

    //Hvor sektionen er kommet ind i synsfeltet, tilføjes der "show-animate", eller fjernes den
    if (scrollDistance >= secDistance) {
      sec.classList.add("show-animate");
    } else {
      sec.classList.remove("show-animate");
    }
  });
};

const section0ne = document.querySelector(".sec1");

section0ne.addEventListener("mouseover", function () {
  this.classList.add("scale");
});

section0ne.addEventListener("mouseout", function () {
  this.classList.remove("scale");
});

const getHorseImg = document.getElementById("horseElem");
const getBearImg = document.getElementById("bearElem");
const getDogImg = document.getElementById("dogElem");

const soundHorse = new Audio();
soundHorse.src = "../sound/horse-neigh.mp3";

const soundBear = new Audio();
soundBear.src = "../sound/bear.mp3";

const soundDog = new Audio();
soundDog.src = "../sound/dog-bark.mp3";

if (getHorseImg) {
  getHorseImg.addEventListener("click", () => {
    soundHorse.play();
  });
}

if (getBearImg) {
  getBearImg.addEventListener("click", () => {
    soundBear.play();
  });
}

if (getDogImg) {
  getDogImg.addEventListener("click", () => {
    soundDog.play();
  });
}

if (getDogImg) {
  getDogImg.addEventListener("click", function () {
    this.classList.toggle("anim-scale");
  });
}

if (getBearImg) {
  getBearImg.addEventListener("click", function () {
    this.classList.toggle("anim-rotate");
  });
}

if (getHorseImg) {
  getHorseImg.addEventListener("click", function () {
    this.classList.toggle("anim-skew");
  });
}
