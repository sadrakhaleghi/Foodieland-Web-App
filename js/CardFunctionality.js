const hamburgerMenu = document.querySelector('.hamburger-menu');
const navMenu1 = document.querySelector('.header-section nav');

if (hamburgerMenu && navMenu1) {
    hamburgerMenu.addEventListener('click', () => {
        navMenu1.classList.toggle('active');
    });
}

const hamburgerBtn = document.querySelector('.hamburger-btn');
const navMenu2 = document.querySelector('.nav-wrapper');

if (hamburgerBtn && navMenu2) {
    hamburgerBtn.addEventListener('click', () => {
        navMenu2.classList.toggle('active');
        hamburgerBtn.classList.toggle('active');
    });
}

document.addEventListener('click', (event) => {
    const clickedCard = event.target.closest('.recipes-item, .Recipe-list-item, .rightSideAds-listItem');

    if (!clickedCard) return; 

    if (clickedCard.classList.contains('Recipe-list-item')) {
        window.location.href = "../html/BlogPostPage.html";
    } 
    else {
        window.location.href = "../html/Recipe_Details.html";
    }
});