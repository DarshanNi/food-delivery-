var swiper = new Swiper(".mySwiper", {
    direction: "horizontal",
    loop: true,

    navigation: {
        nextEl: "#next",
        prevEl: "#prev",
    },

    slidesPerView: 1,
    spaceBetween: 20,
});