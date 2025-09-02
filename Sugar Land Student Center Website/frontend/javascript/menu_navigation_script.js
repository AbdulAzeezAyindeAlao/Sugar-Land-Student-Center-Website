document.addEventListener('DOMContentLoaded', function() {
    const menuToggle = document.querySelector('.menu-toggle');
    const navMenu = document.querySelector('.nav-menu');

    menuToggle.addEventListener('click', function() {
        // Toggle the 'expanded' class on the nav-menu
        navMenu.classList.toggle('expanded');
    });
});