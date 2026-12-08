
/* =========================================
   ALEX MORGAN — PERSONAL PORTFOLIO
   Demo 08 | ECHOX Portfolio Collection
========================================= */

document.addEventListener("DOMContentLoaded", () => {

  // ELEMENTS
  const preloader = document.getElementById("preloader");
  const header = document.getElementById("header");
  const menuToggle = document.getElementById("menuToggle");
  const nav = document.getElementById("nav");
  const backToTop = document.getElementById("backToTop");
  const toast = document.getElementById("toast");

  // PRELOADER
  window.addEventListener("load", () => {
    setTimeout(() => {
      preloader?.classList.add("hide");
    }, 500);
  });

  // FALLBACK FOR SLOW OR INTERRUPTED LOAD EVENTS
  setTimeout(() => {
    preloader?.classList.add("hide");
  }, 2500);

  // CURRENT YEAR
  const year = document.getElementById("year");
  if (year) {
    year.textContent = new Date().getFullYear();
  }

  // MOBILE NAVIGATION
  function closeMenu() {
    menuToggle?.classList.remove("active");
    nav?.classList.remove("open");
    document.body.classList.remove("menu-open");
    menuToggle?.setAttribute("aria-expanded", "false");
  }

  menuToggle?.setAttribute("aria-expanded", "false");

  menuToggle?.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");

    menuToggle.classList.toggle("active", isOpen);
    document.body.classList.toggle("menu-open", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  document.querySelectorAll(".nav-link, .nav-cta").forEach(link => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape") closeMenu();
  });

  // HEADER SCROLL EFFECT
  function handleHeader() {
    const scrollPosition = window.scrollY;

    header?.classList.toggle("scrolled", scrollPosition > 40);
    backToTop?.classList.toggle("show", scrollPosition > 500);
  }

  window.addEventListener("scroll", handleHeader, { passive: true });
  handleHeader();

  // BACK TO TOP
  backToTop?.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });

  // REVEAL ANIMATIONS
  const revealElements = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.12
    });

    revealElements.forEach(element => {
      revealObserver.observe(element);
    });
  } else {
    revealElements.forEach(element => {
      element.classList.add("visible");
    });
  }

  // ACTIVE NAVIGATION LINK
  const sections = document.querySelectorAll("main section[id]");
  const navLinks = document.querySelectorAll(".nav-link");

  if ("IntersectionObserver" in window) {
    const sectionObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          navLinks.forEach(link => {
            link.classList.toggle(
              "active",
              link.getAttribute("href") === `#${entry.target.id}`
            );
          });
        }
      });
    }, {
      rootMargin: "-30% 0px -60% 0px"
    });

    sections.forEach(section => {
      sectionObserver.observe(section);
    });
  }

  // TOAST NOTIFICATION
  let toastTimeout;

  function showToast(message) {
    if (!toast) return;

    toast.textContent = message;
    toast.classList.add("show");

    clearTimeout(toastTimeout);

    toastTimeout = setTimeout(() => {
      toast.classList.remove("show");
    }, 3000);
  }

  // TESTIMONIAL SLIDER
  const testimonials = [
    {
      text: "Alex has an incredible eye for detail and a unique ability to turn ideas into beautiful digital products. The entire experience was smooth and professional.",
      name: "Jordan Davis",
      role: "Founder, Nova Studio",
      initials: "JD"
    },
    {
      text: "Working with Alex was an excellent experience. The design was thoughtful, the communication was clear, and the final result exceeded our expectations.",
      name: "Emily Carter",
      role: "Marketing Director, Mono",
      initials: "EC"
    },
    {
      text: "Alex combines creativity and technical understanding perfectly. Our new digital experience feels modern, intuitive and genuinely memorable.",
      name: "Michael Reed",
      role: "CEO, Pulse Digital",
      initials: "MR"
    }
  ];

  let currentTestimonial = 0;

  const testimonialText = document.getElementById("testimonialText");
  const testimonialName = document.getElementById("testimonialName");
  const testimonialRole = document.getElementById("testimonialRole");
  const testimonialAvatar = document.getElementById("testimonialAvatar");

  function updateTestimonial() {
    const item = testimonials[currentTestimonial];

    if (testimonialText) testimonialText.textContent = item.text;
    if (testimonialName) testimonialName.textContent = item.name;
    if (testimonialRole) testimonialRole.textContent = item.role;
    if (testimonialAvatar) testimonialAvatar.textContent = item.initials;
  }

  document.getElementById("nextTestimonial")?.addEventListener("click", () => {
    currentTestimonial =
      (currentTestimonial + 1) % testimonials.length;

    updateTestimonial();
  });

  document.getElementById("prevTestimonial")?.addEventListener("click", () => {
    currentTestimonial =
      (currentTestimonial - 1 + testimonials.length) % testimonials.length;

    updateTestimonial();
  });

  updateTestimonial();

  // CONTACT FORM
  const contactForm = document.getElementById("contactForm");

  contactForm?.addEventListener("submit", event => {
    event.preventDefault();

    if (!contactForm.checkValidity()) {
      contactForm.reportValidity();
      return;
    }

    const formData = new FormData(contactForm);

    const enquiry = {
      name: formData.get("name").trim(),
      email: formData.get("email").trim(),
      subject: formData.get("subject").trim(),
      message: formData.get("message").trim(),
      date: new Date().toISOString()
    };

    try {
      const savedEnquiries = JSON.parse(
        localStorage.getItem("alex_portfolio_enquiries") || "[]"
      );

      savedEnquiries.push(enquiry);

      localStorage.setItem(
        "alex_portfolio_enquiries",
        JSON.stringify(savedEnquiries)
      );

      showToast("Message saved successfully! (Demo only)");
      contactForm.reset();

    } catch (error) {
      console.error("Unable to save enquiry:", error);
      showToast("Unable to save message on this device.");
    }
  });

  // SMOOTH SCROLL FOR INTERNAL LINKS
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", event => {
      const targetId = link.getAttribute("href");

      if (!targetId || targetId === "#") return;

      const target = document.querySelector(targetId);

      if (target) {
        event.preventDefault();

        closeMenu();

        target.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });
      }
    });
  });

  // PROJECT CARD DEMO INTERACTION
  document.querySelectorAll(".project-image").forEach(project => {
    project.addEventListener("click", event => {
      event.preventDefault();
      showToast("Project preview is part of this portfolio demo.");
    });
  });

  // IMAGE ERROR HANDLING
  document.querySelectorAll("img").forEach(img => {
    img.addEventListener("error", () => {
      console.warn("Image could not be loaded:", img.src);
    });
  });

  // CONSOLE BRANDING
  console.log(
    "%c ALEX MORGAN %c PERSONAL PORTFOLIO ",
    "background:#B8F36B;color:#111318;padding:8px;font-weight:bold;",
    "background:#111318;color:#ffffff;padding:8px;"
  );

  console.log("Designed & developed as an ECHOX portfolio demo.");

});
