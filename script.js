let prevButton = document.querySelector(".backward");
let nextButton = document.querySelector(".forward");
const arraySlides = document.querySelectorAll(".slide");
let index = 0;
const ul = document.querySelector("ul");

function activeSlide() {
    let activedSlide = document.querySelector(".slide.active");
    activedSlide.classList.remove("active");
    arraySlides[index].classList.add("active");


    let activedBullets = document.querySelector("li.active");
    activedBullets.classList.remove("active");
    arrayBullets[index].classList.add("active");

    document.querySelectorAll("h2.active, p.active, .iButton.active, .sButton.active").forEach(el => el.classList.remove("active"));

    let coisasSlide = arraySlides[index].querySelectorAll("h2, p, .iButton, .sButton");
    coisasSlide.forEach(el => el.classList.add("active"));

}

nextButton.onclick = () => {
    if (index < arraySlides.length - 1) {
        index = index + 1;
        activeSlide()
    } else {
        index = 0;
        activeSlide()
    }
}

prevButton.onclick = () => {
    if (index > 0) {
        index = index - 1;
        activeSlide();
    } else {
        index = arraySlides.length - 1;
        activeSlide();
    }
}

//Loop for para criar bullets
for (let i = 0; i < arraySlides.length; i++) {
    let li = document.createElement("li");
    ul.appendChild(li)
}

document.querySelector("li").classList.add("active");
const arrayBullets = document.querySelectorAll("li");
arrayBullets.forEach((bullet, i) => {
    bullet.onclick = () => {
        index = i;
        activeSlide()
    }
})