
const menu = document.querySelector('#mobile-menu')
const menuLinks = document.querySelector('.navbar__menu')
const navLogo = document.querySelector('#navbar__Phainon')

//Music Toggle
// --- MUSIC ON BY DEFAULT ---

const audio = document.getElementById("bg-music");
const musicBtn = document.getElementById("music-toggle");
const musicIcon = document.getElementById("music-icon");

// --- PLAY MUSIC IMMEDIATELY (muted autoplay) ---
audio.volume = 0.3;
audio.muted = true;      // required to autoplay
audio.play();            // plays but muted
musicIcon.className = "fa-solid fa-volume-high"; // show ON icon

// --- UNMUTE AFTER FIRST CLICK ANYWHERE ---
document.addEventListener("scroll", () => {
    audio.muted = false; // music becomes audible
}, { once: true });

// --- USER MANUAL TOGGLE ---
musicBtn.addEventListener("click", (event) => {
    event.stopPropagation();

    if (audio.paused) {
        audio.play();
        musicIcon.className = "fa-solid fa-volume-high";
    } else {
        audio.pause();
        musicIcon.className = "fa-solid fa-volume-xmark";
    }
});


//Display Mobile Menu

function mobileMenu() {
    menu.classList.toggle('is-active');
    menuLinks.classList.toggle('active');
}

menu.addEventListener('click', mobileMenu)

const highlightMenu = () => {
    const element = document.querySelector('.highlight')
    const homeMenu = document.querySelector('#home-page')
    const aboutMenu = document.querySelector('#about-page')
    const galleryMenu = document.querySelector('#gallery-page')

    let scrollPos = window.scrollY
    console.log(scrollPos)

    //adds 'hilight' class to menu items
    if(window.innerWidth > 960 && scrollPos < 600){
        homeMenu.classList.add('highlight')
        aboutMenu.classList.remove('highlight')
        return
    }

    //for About section
    else if(window.innerWidth > 960 && scrollPos < 1400){
        aboutMenu.classList.add('highlight')
        homeMenu.classList.remove('highlight')
        galleryMenu.classList.remove('highlight')
        return
    }

    //for gallery section
    else if(window.innerWidth > 960 && scrollPos < 2345){
        aboutMenu.classList.remove('highlight')
        galleryMenu.classList.add('highlight')
    }

    if((element && window.innerWidth < 960 && scrollPos < 600) || element){
        element.classList.remove('highlight')
    }

}

window.addEventListener('scroll', highlightMenu)
window.addEventListener('click', highlightMenu)

//close menu mobile menu when clicking on a menu item
const hideMobileMenu = () => {
    const menuBars = document.querySelector('.is-active')
    if(window.innerWidth <= 960 && menuBars){
        menu.classList.toggle('is-active')
        menuLinks.classList.remove('active')
    }
}

menuLinks.addEventListener('click', hideMobileMenu)
navLogo.addEventListener('click', hideMobileMenu)

//Lightbox Functionality

const galleryImages = document.querySelectorAll('.gallery__card img');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxClose = document.getElementById('lightbox-close');

// OPEN LIGHTBOX
galleryImages.forEach(img => {
    img.addEventListener('click', () => {
        lightboxImg.src = img.src;    // display clicked image
        lightbox.style.display = 'flex';
    });
});

// CLOSE LIGHTBOX (on X)
lightboxClose.addEventListener('click', () => {
    lightbox.style.display = 'none';
});

// CLOSE LIGHTBOX (click outside image)
lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
        lightbox.style.display = 'none';
    }
});