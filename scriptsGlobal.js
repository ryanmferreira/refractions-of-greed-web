let slideIndex = 1;

const navbar = document.getElementById("mySidenav");
const menuIcon = document.querySelector(".menuIcon");
const navbarButtons = document.querySelectorAll(".navBtn");

let isMenuEnabled = false;

// Menuzinho Mobile
function setNav(open) {
    if (!navbar) return;

    navbar.classList.toggle("is-open", open);

    if (menuIcon) {
        menuIcon.setAttribute("aria-expanded", String(open));
    }

    isMenuEnabled = open;
}

function alternateNav() {
    setNav(!isMenuEnabled);
}

function closeNav() {
    setNav(false);
}

navbarButtons.forEach(btn => {
    btn.addEventListener("click", () => {
        if (isMenuEnabled) {
            closeNav();
        }
    });
});

document.addEventListener("keydown", e => {
    if (e.key === "Escape" && isMenuEnabled) {
        closeNav();
    }
});

// Se a tela crescer para o layout desktop, garante que o menu feche
window.addEventListener("resize", () => {
    if (window.innerWidth > 900 && isMenuEnabled) {
        closeNav();
    }
});

// Navegação do carrossel
function plusSlides(x) {
    showSlides(slideIndex += x);
}

function currentSlide(x) {
    showSlides(slideIndex = x);
}

function showSlides(x) {
    const slides = document.getElementsByClassName("slides");
    const dots = document.getElementsByClassName("dot");

    if (!slides.length) return;

    if (x > slides.length) {
        slideIndex = 1;
    }
    else if (x < 1) {
        slideIndex = slides.length;
    }

    // Oculta os slides
    for (let i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";
    }

    // Remove a classe "active" dos dots
    for (let i = 0; i < dots.length; i++) {
        dots[i].classList.remove("active");
        dots[i].setAttribute("aria-current", "false");
    }

    // Exibe o slide atual
    slides[slideIndex - 1].style.display = "block";

    // Marca o dot correspondente (se ele existir)
    const activeDot = dots[slideIndex - 1];

    if (activeDot) {
        activeDot.classList.add("active");
        activeDot.setAttribute("aria-current", "true");
    }
}

// Permite usar os controles do carrossel pelo teclado
document.querySelectorAll(".prev, .next, .dot").forEach(control => {
    control.addEventListener("keydown", e => {
        if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            control.click();
        }
    });
});

// Scroll Into View
document.querySelectorAll('#mySidenav [data-target]').forEach(option => {
    option.addEventListener('click', e => {
        e.preventDefault();

        const optionID = option.getAttribute('data-target');
        const optionElement = document.getElementById(optionID);

        if (optionElement) {
            optionElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

showSlides(slideIndex);
