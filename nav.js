// ========== nav.js ==========

document.addEventListener("DOMContentLoaded", () => {
  const nav = document.querySelector("#mainNav");
  const menuBtn = document.getElementById("menu-btn");
  const navLinks = document.getElementById("nav-links");
  const menuIcon = menuBtn?.querySelector("i");
  const navLinkItems = navLinks?.querySelectorAll("a") || [];
  
  // ==========================================
  // 📏 Calculate navbar height for scroll offset
  // ==========================================
  function getNavbarHeight() {
    if (!nav) return 80; // fallback
    return nav.offsetHeight;
  }

  // Apply scroll margin to all sections
  function applyScrollOffset() {
    const navbarHeight = getNavbarHeight();
    const sections = document.querySelectorAll('section[id]');
    sections.forEach(section => {
      section.style.scrollMarginTop = `${navbarHeight + 20}px`; // +20 for extra breathing room
    });
  }

  // ==========================================
  // 🎬 Desktop Navbar Fade-in after 3 seconds
  // ==========================================
  setTimeout(() => {
    nav?.classList.add("nav-visible");
    // Apply offset after navbar is visible
    setTimeout(applyScrollOffset, 100);
  }, 3000);

  // ==========================================
  // 🍔 Mobile Menu Toggle (smooth close)
  // ==========================================
  if (menuBtn && navLinks) {
    menuBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      
      // Toggle menu with smooth transition
      if (navLinks.classList.contains("show")) {
        navLinks.classList.remove("show");
        menuIcon?.classList.replace("fa-times", "fa-bars");
      } else {
        navLinks.classList.add("show");
        menuIcon?.classList.replace("fa-bars", "fa-times");
      }
    });
  }

  // ==========================================
  // 📎 Navigation Links - Smooth scroll with offset
  // ==========================================
  navLinkItems.forEach((link) => {
    link.addEventListener("click", (e) => {
      const href = link.getAttribute("href");

      // Close mobile menu with smooth animation
      if (navLinks?.classList.contains("show")) {
        navLinks.classList.remove("show");
        menuIcon?.classList.replace("fa-times", "fa-bars");
      }

      // Handle internal section links with offset
      if (href && href.startsWith("#")) {
        const target = document.querySelector(href);
        if (target) {
          e.preventDefault();
          
          // Get navbar height for offset
          const navbarHeight = getNavbarHeight();
          const targetPosition = target.getBoundingClientRect().top + window.scrollY - navbarHeight; 
          
          window.scrollTo({
            top: targetPosition,
            behavior: "smooth",
          });
        }
      }
    });
  });

  // ==========================================
  // 📜 Navbar scroll behavior - Desktop fixed
  // ==========================================
  window.addEventListener("scroll", () => {
    const currentScrollY = window.scrollY;

    // Add background when scrolled
    if (currentScrollY > 10) {
      nav?.classList.add("scrolled");
    } else {
      nav?.classList.remove("scrolled");
    }
  });

  // ==========================================
  // 🔄 Recalculate offset on window resize
  // ==========================================
  let resizeTimeout;
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(() => {
      applyScrollOffset();
    }, 250);
  });

  // ==========================================
  // 🚀 Initial offset application (fallback)
  // ==========================================
  // Apply offset after a short delay to ensure navbar is rendered
  setTimeout(applyScrollOffset, 500);
});