// Typing Effect

const typedText = document.getElementById("typed");

const words = ["Web Developer", "Designer", "Freelancer"];

let wordIndex = 0;

let charIndex = 0;

let currentWord = "";

let isDeleting = false;

function type() {

  currentWord = words[wordIndex];

  if (isDeleting) {

    typedText.textContent = currentWord.substring(0, charIndex--);

    if (charIndex < 0) {

      isDeleting = false;

      wordIndex = (wordIndex + 1) % words.length;

    }

  } else {

    typedText.textContent = currentWord.substring(0, charIndex++);

    if (charIndex > currentWord.length) {

      isDeleting = true;

      setTimeout(type, 1000); // pause before deleting

      return;

    }

  }

  setTimeout(type, isDeleting ? 80 : 120);

}

type();

// Smooth Scroll

document.querySelectorAll('.nav-links a').forEach(link => {

  link.addEventListener('click', e => {

    e.preventDefault();

    document.querySelector(link.getAttribute('href')).scrollIntoView({

      behavior: 'smooth'

    });

  });

});