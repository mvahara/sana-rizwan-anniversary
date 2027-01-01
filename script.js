
const envelope = document.getElementById("envelope");

let isOpened = false;

envelope.addEventListener("click", function () {

    if (isOpened) return;

    isOpened = true;

    const flap = document.querySelector(".envelope-flap");
    const heart = document.querySelector(".envelope-heart");
    const letter = document.querySelector(".letter-preview");

    flap.style.transform = "rotateX(180deg)";
    flap.style.zIndex = "1";

    heart.style.opacity = "0";

    letter.style.transition = "transform 1.5s ease";
    letter.style.transform = "translateY(-100px)";

});
