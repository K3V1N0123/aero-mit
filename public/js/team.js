const fadeItems = document.querySelectorAll(".fade-item");

const observer = new IntersectionObserver(
  (entries) => {
entries.forEach((entry, index) => {
  if (entry.isIntersecting) {
    entry.target.style.transitionDelay = `${index * 80}ms`;
    entry.target.classList.add("visible");
    observer.unobserve(entry.target);
  }
});

  },
  {
    threshold: 0.15
  }
);

fadeItems.forEach(item => observer.observe(item));

/*Navbar*/
const navbar = document.getElementById("navbar");
const navToggle = document.getElementById("navToggle");
const navLinks = document.querySelector(".nav-links");

/* Change navbar on scroll */
window.addEventListener("scroll", () => {
  if (window.scrollY > 60) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
});

/* Mobile toggle */
navToggle.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});


/* SECTION REVEAL */
const reveals = document.querySelectorAll(".reveal");

const sectionObserver = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("active");
      }
    });
  },
  { threshold: 0.25 }
);

reveals.forEach(section => sectionObserver.observe(section));
