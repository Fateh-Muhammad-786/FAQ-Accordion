
document.querySelectorAll(".q").forEach(btn => {

    btn.addEventListener("click", () => {
    btn.nextElementSibling.classList.toggle("show");

    });
});
