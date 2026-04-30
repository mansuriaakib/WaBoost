// SWIPER JS [START]
document.addEventListener("DOMContentLoaded", function () {
    const swiper = new Swiper('.myTestimonialSlider', {
        slidesPerView: 1,
        spaceBetween: 20,
        loop: true,
        pagination: {
            el: '.swiper-pagination',
            clickable: true,
        },
        navigation: {
            nextEl: '.swiper-button-next',
            prevEl: '.swiper-button-prev',
        },
        breakpoints: {
            640: {
                slidesPerView: 2,
            },
            1024: {
                slidesPerView: 3,
            },
        },
    });
});
// SWIPER JS [END]

// MOBILE MENU JS [START]
const menuBtn = document.getElementById("menuBtn");
const closeBtn = document.getElementById("closeBtn");
const mobileMenu = document.getElementById("mobileMenu");
const overlay = document.getElementById("overlay");

menuBtn.onclick = () => {
    mobileMenu.style.right = "0";
    overlay.classList.remove("hidden");
};

closeBtn.onclick = () => {
    mobileMenu.style.right = "-100%";
    overlay.classList.add("hidden");
};

overlay.onclick = () => {
    mobileMenu.style.right = "-100%";
    overlay.classList.add("hidden");
};
// MOBILE MENU JS [END]