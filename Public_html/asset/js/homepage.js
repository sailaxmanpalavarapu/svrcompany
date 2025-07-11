const items = document.querySelectorAll(".accordion-item h2");

// Keyboard navigation support
items.forEach((item, idx) => {
    item.setAttribute("tabindex", "0");
    item.addEventListener("keydown", function(e) {
        if (e.key === "ArrowDown") {
            e.preventDefault();
            items[(idx + 1) % items.length].focus();
        } else if (e.key === "ArrowUp") {
            e.preventDefault();
            items[(idx - 1 + items.length) % items.length].focus();
        } else if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            toggleAccordion.call(item);
        }
    });
});

function toggleAccordion() {
    const itemToggle = this.getAttribute("aria-expanded");

    // Uncomment below to allow multiple open
    // if (itemToggle == "false") {
    //     this.setAttribute("aria-expanded", "true");
    // } else {
    //     this.setAttribute("aria-expanded", "false");
    //     return;
    // }

    // Only one open at a time
    for (let i = 0; i < items.length; i++) {
        items[i].setAttribute("aria-expanded", "false");
    }
    if (itemToggle == "false") {
        this.setAttribute("aria-expanded", "true");
    }
}

items.forEach((item) => item.addEventListener("click", toggleAccordion));

// Close all accordions when clicking outside
document.addEventListener("click", function(e) {
    if (![...items].some(item => item.contains(e.target))) {
        items.forEach(item => item.setAttribute("aria-expanded", "false"));
    }
});

// Mobile Menu Toggle
document.addEventListener('DOMContentLoaded', function() {
  const mobileMenuToggle = document.querySelector('.menu-toggle');
  const navMenu = document.querySelector('.nav-menu');
  
  if (mobileMenuToggle && navMenu) {
    mobileMenuToggle.addEventListener('click', function() {
      this.classList.toggle('active');
      navMenu.classList.toggle('active');
      
      // Toggle aria-expanded for accessibility
      const isExpanded = this.getAttribute('aria-expanded') === 'true';
      this.setAttribute('aria-expanded', !isExpanded);
    });
    
    // Close menu when clicking on a link
    document.querySelectorAll('.nav-menu a').forEach(link => {
      link.addEventListener('click', () => {
        mobileMenuToggle.classList.remove('active');
        navMenu.classList.remove('active');
        mobileMenuToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }
  
  // Initialize mobile menu state
  function initMobileMenu() {
    if (window.innerWidth <= 767) {
      const mobileMenuToggle = document.querySelector('.menu-toggle');
      if (mobileMenuToggle) {
        mobileMenuToggle.setAttribute('aria-label', 'Toggle navigation menu');
        mobileMenuToggle.setAttribute('aria-expanded', 'false');
      }
    }
  }
  
  initMobileMenu();
  
  // Accordion functionality
  const accordionItems = document.querySelectorAll(".accordion-item h2");
  
  accordionItems.forEach((item, idx) => {
    // Set initial state
    item.setAttribute("aria-expanded", "false");
    item.setAttribute("tabindex", "0");
    
    // Keyboard navigation
    item.addEventListener("keydown", function(e) {
      if (e.key === "ArrowDown") {
        e.preventDefault();
        accordionItems[(idx + 1) % accordionItems.length].focus();
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        accordionItems[(idx - 1 + accordionItems.length) % accordionItems.length].focus();
      } else if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        toggleAccordion.call(item);
      }
    });
  });
  
  function toggleAccordion() {
    const itemToggle = this.getAttribute("aria-expanded");
    
    // Close all items first
    accordionItems.forEach(item => {
      item.setAttribute("aria-expanded", "false");
    });
    
    // Open clicked item if it was closed
    if (itemToggle === "false") {
      this.setAttribute("aria-expanded", "true");
    }
  }
  
  accordionItems.forEach(item => {
    item.addEventListener("click", toggleAccordion);
  });
  
  // Close accordions when clicking outside
  document.addEventListener("click", function(e) {
    if (![...accordionItems].some(item => item.contains(e.target))) {
      accordionItems.forEach(item => {
        item.setAttribute("aria-expanded", "false");
      });
    }
  });
});

// Window resize handler
window.addEventListener('resize', function() {
  const navMenu = document.querySelector('.nav-menu');
  const mobileMenuToggle = document.querySelector('.menu-toggle');
  
  if (window.innerWidth > 767) {
    if (navMenu) navMenu.style.display = 'block';
    if (mobileMenuToggle) {
      mobileMenuToggle.classList.remove('active');
      mobileMenuToggle.setAttribute('aria-expanded', 'false');
    }
  } else {
    if (navMenu && !navMenu.classList.contains('active')) {
      navMenu.style.display = 'none';
    }
  }
});