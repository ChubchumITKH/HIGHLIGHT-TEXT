
const container = document.querySelector(".box-container");
const box = document.querySelector(".box-hightlight");

function hightlightText(event) {

    const X = event.clientX;
    const Y = event.clientY;

    box.style.left = `${X}px`;
    box.style.top = `${Y}px`;
}

container.addEventListener("mousemove", hightlightText);