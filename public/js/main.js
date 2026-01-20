/* PAGE FADE IN */
window.addEventListener("load", () => {
  document.body.classList.add("page-loaded");
});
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

/* CARD ANIMATIONS */
const cards = document.querySelectorAll(".card");

if (cards.length > 0) {
  const cardObserver = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("show");
          cardObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.3 }
  );

  cards.forEach(card => cardObserver.observe(card));
}
/* SUBSYSTEM SVG + TEXT ANIMATION */
const subsystemCards = document.querySelectorAll(".subsystem-card");

const subsystemObserver = new IntersectionObserver(
  entries => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.classList.add("active");
        }, index * 150); // stagger effect
        subsystemObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.3 }
);

subsystemCards.forEach(card => subsystemObserver.observe(card));

const hero = document.querySelector(".hero");

const heroObserver = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navbar.classList.remove("dark");
      } else {
        navbar.classList.add("dark");
      }
    });
  },
  { threshold: 0.4 }
);

heroObserver.observe(hero);



if (hero) {
  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          hero.classList.add("active");
        } else {
          hero.classList.add("fade");
        }
      });
    },
    { threshold: 0.4 }
  );

  observer.observe(hero);
}
// Hero svg animation


document.addEventListener("DOMContentLoaded", () => {
  const paths = document.querySelectorAll(".bp-svg .bp-path");

  paths.forEach((path) => {
    const length = path.getTotalLength();

    // 1. Setup paths to be hidden
    gsap.set(path, {
      strokeDasharray: length,
      strokeDashoffset: length,
      opacity: 0
    });

    // 2. Animate the "Drawing" sequence
    gsap.to(path, {
      strokeDashoffset: 0,
      opacity: 1,
      duration: 2.5,
      ease: "power2.inOut",
      // Delay details so main frames appear first
      delay: path.classList.contains('primary') ? 0.2 : 0.85,
      stagger: 0.02
    });
  });

  // 3. Optional: Add a slight floating parallax effect
  document.addEventListener("mousemove", (e) => {
    const moveX = (e.clientX / window.innerWidth - 0.5) * 15;
    const moveY = (e.clientY / window.innerHeight - 0.5) * 15;

    gsap.to(".bp-item", {
      x: moveX,
      y: moveY,
      duration: 1,
      ease: "power1.out"
    });
  });
});
// Replace drawSVG animations with manual stroke-dasharray and stroke-dashoffset
document.addEventListener("DOMContentLoaded", () => {
  const svgs = document.querySelectorAll(".bp-svg");

  svgs.forEach(svg => {
    // Match this delay to your stroke animation duration
    const DRAW_DURATION = 2500; // ms

    setTimeout(() => {
      svg.classList.add("show-labels");
    }, DRAW_DURATION);
  });
});



