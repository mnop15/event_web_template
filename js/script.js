const loader = document.querySelector('#preloader');

window.addEventListener('load', () => {
  loader.classList.add('fade-out');
  setTimeout(() => {
    loader.style.display = 'none';
  }, 800);
});

document.addEventListener("DOMContentLoaded", function () {

    const backToTop = document.getElementById("backToTop");

    window.addEventListener("scroll", function () {
        if (window.scrollY > 300) {
            backToTop.classList.remove("hidden");
            backToTop.classList.add("flex");
        } else {
            backToTop.classList.add("hidden");
            backToTop.classList.remove("flex");
        }
    });

    backToTop.addEventListener("click", function () {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });

});

document.getElementById('menu-btn').onclick = () => {
    document.getElementById('mobile-menu').classList.toggle('hidden')
}

