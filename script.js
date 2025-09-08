// Typing effect for About Me section

const text = "Hi, I'm Shivpal S, a passionate student exploring web development and design. I love creating clean, responsive websites and learning new technologies every day.";

const typingElement = document.getElementById("typing-text");

let index = 0;

function typeEffect() {

  if (index < text.length) {

    typingElement.textContent += text.charAt(index);

    index++;

    setTimeout(typeEffect, 50);

  }

}

window.onload = typeEffect;

// Scroll reveal animation

const sections = document.querySelectorAll("section");

const observer = new IntersectionObserver(entries => {

  entries.forEach(entry => {

    if (entry.isIntersecting) {

      entry.target.classList.add("show");

    }

  });

}, { threshold: 0.2 });

sections.forEach(section => {

  observer.observe(section);

});

// Skill click alert

document.querySelectorAll('.skill').forEach(skill => {

  skill.addEventListener('click', () => {

    alert(`You clicked on ${skill.textContent} skill!`);

  });

});