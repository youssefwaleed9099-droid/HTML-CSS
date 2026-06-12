document.addEventListener('DOMContentLoaded', function () {
    const toggle_button = document.querySelector('.navbar .mobile-menu-toggle');

    const mobileMenu = document.querySelector('.navbar .mobile-menu-items')

    toggle_button.addEventListener('click', function () {
        mobileMenu.classList.toggle('active')
    })
});


// change navbar background on scroll

window.addEventListener('scroll',function() {
    const navbar = document.querySelector('.navbar');

    if (window.scrollY > 0) {
        navbar.classList.add('navbar-scroll')
    }else {
        navbar.classList.remove('navbar-scroll')
    }
});