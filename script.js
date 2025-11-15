var index = 1;

document.querySelectorAll(".bingo-sub-box").forEach((sub_box)=> {
    sub_box.addEventListener("click", (sub) => {
    sub.target.querySelector(".bingo-num").innerText = index++;
}, { once: true });
});