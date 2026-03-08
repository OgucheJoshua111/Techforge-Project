// Navbar scroll effect
window.addEventListener('scroll', function() {
  const navbar = document.getElementById('navbar');
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// Mobile menu toggle
const navToggle = document.querySelector('.nav-toggle');
const navMenu = document.querySelector('.nav-menu');

navToggle.addEventListener('click', function() {
  navMenu.classList.toggle('active');
  navToggle.classList.toggle('active');
});

// Close mobile menu when clicking on a link
const navLinks = document.querySelectorAll('.nav-menu a');
navLinks.forEach(link => {
  link.addEventListener('click', function() {
    navMenu.classList.remove('active');
    navToggle.classList.remove('active');
  });
});
 




// script.js - Simple WhatsApp button enhancements

document.addEventListener('DOMContentLoaded', () => {
  const waButton = document.querySelector('.whatsapp-float');

  if (!waButton) return; // safety check

  // 1. Periodic gentle pulse (every 6-8 seconds)
  setInterval(() => {
    waButton.classList.add('pulse');
    setTimeout(() => {
      waButton.classList.remove('pulse');
    }, 2000); // pulse duration matches CSS animation
  }, 7000);   // repeat every 7 seconds

  // 2. Optional: Hide on scroll down, show on scroll up
  let lastScrollY = window.scrollY;
  
  window.addEventListener('scroll', () => {
    const currentScrollY = window.scrollY;

    if (currentScrollY > lastScrollY && currentScrollY > 200) {
      // scrolling down → hide
      waButton.classList.add('whatsapp-hidden');
    } else {
      // scrolling up or near top → show
      waButton.classList.remove('whatsapp-hidden');
    }

    lastScrollY = currentScrollY;
  });

  // Bonus: Remove pulse on hover/click so it doesn't fight user interaction
  waButton.addEventListener('mouseenter', () => {
    waButton.classList.remove('pulse');
  });

  waButton.addEventListener('click', () => {
    waButton.classList.remove('pulse');
  });
});




  // Smooth counter animation (starts from 0 → target number)
  const animateCounter = (counter) => {
    const target = parseFloat(counter.getAttribute('data-target'));
    const suffix = counter.getAttribute('data-suffix') || '';
    const duration = 2000; // 2 seconds (feels perfect)

    let startTime = null;

    const step = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      
      // Nice easing so it slows down at the end (professional look)
      const eased = 1 - Math.pow(1 - progress, 3);
      
      const value = Math.floor(target * eased);
      counter.textContent = value + suffix;

      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        counter.textContent = Math.floor(target) + suffix; // ensure exact final number
      }
    };

    requestAnimationFrame(step);
  };

  // Trigger animation only when the numbers scroll into view
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        observer.unobserve(entry.target); // run only once
      }
    });
  }, { threshold: 0.5 }); // starts when 50% of the number is visible

  // Apply to all three counters
  document.querySelectorAll('.counter').forEach((counter) => {
    observer.observe(counter);
  });




/*---FAQ---*/

document.addEventListener("DOMContentLoaded", () =>{
  document.querySelectorAll('.faq-question'). forEach(button => {
    button.addEventListener('click', () => {
      const item = button.parentElement;


      item.classList.toggle('active');



      document.querySelectorAll('faq-item' ). forEach(other => {
        if(other !==item) {
other.classList.remove('active');
        }
      });
    });
  });
});


/*---blog section---*/
document.addEventListener('DOMContentLoaded', () => {
  const track = document.querySelector('.carousel-track');
  const prevBtn = document.querySelector('.carousel-arrow.prev');
  const nextBtn = document.querySelector('.carousel-arrow.next');

  if (!track || !prevBtn || !nextBtn) return;

  const cardWidth = document.querySelector('.blog-card').offsetWidth + 24; // width + gap
  let scrollPosition = 0;

  function updateButtons() {
    prevBtn.disabled = scrollPosition <= 0;
    // Approximate max scroll – you can make this more precise if needed
    nextBtn.disabled = scrollPosition >= (track.scrollWidth - track.clientWidth - 10);
  }

  prevBtn.addEventListener('click', () => {
    scrollPosition -= cardWidth * 1; // move 1 card (or change to 2–3)
    scrollPosition = Math.max(0, scrollPosition);
    track.style.transform = `translateX(-${scrollPosition}px)`;
    updateButtons();
  });

  nextBtn.addEventListener('click', () => {
    scrollPosition += cardWidth * 1;
    const maxScroll = track.scrollWidth - track.clientWidth;
    scrollPosition = Math.min(maxScroll, scrollPosition);
    track.style.transform = `translateX(-${scrollPosition}px)`;
    updateButtons();
  });

  // Initial state
  updateButtons();

  // Optional: re-check on window resize
  window.addEventListener('resize', updateButtons);
});




document.addEventListener('DOMContentLoaded', () => {
  const searchInput = document.getElementById('courseSearch');
  const courseCards  = document.querySelectorAll('.course-card');

  if (!searchInput || courseCards.length === 0) return;

  searchInput.addEventListener('input', function() {
    const searchTerm = this.value.toLowerCase().trim();

    courseCards.forEach(card => {
      // We search only in the <h4> title — most reliable in your structure
      const titleElement = card.querySelector('h4');
      
      // If no <h4> exists in this card → skip or show it
      if (!titleElement) {
        card.style.display = 'block';
        return;
      }

      const titleText = titleElement.textContent.toLowerCase();

      if (titleText.includes(searchTerm)) {
        card.style.display = '';   // reset to default (usually block or grid item)
      } else {
        card.style.display = 'none';
      }
    });
  });
});






  const checkboxes = document.querySelectorAll('#js-topics-list input[type="checkbox"]');
  const progressBar = document.getElementById('progress-bar');
  const progressText = document.getElementById('progress-text');

  // Update UI based on checked count
  function updateProgress() {
    const total = checkboxes.length;
    const checkedCount = Array.from(checkboxes).filter(cb => cb.checked).length;
    const percentage = Math.round((checkedCount / total) * 100);

    progressBar.style.width = `${percentage}%`;
    progressText.textContent = `Progress: ${percentage}% — Keep going! ${percentage === 100 ? '🎉 Completed!' : '🚀'}`;

    // Save to localStorage
    const progress = {};
    checkboxes.forEach(cb => {
      progress[cb.id] = cb.checked;
    });
    localStorage.setItem('tech365-js-progress', JSON.stringify(progress));
  }

  // Load saved progress on page load
  function loadSavedProgress() {
    const saved = localStorage.getItem('tech365-js-progress');
    if (saved) {
      const progress = JSON.parse(saved);
      checkboxes.forEach(cb => {
        if (progress[cb.id] === true) {
          cb.checked = true;
        }
      });
      updateProgress();
    }
  }

  // Event listeners
  checkboxes.forEach(checkbox => {
    checkbox.addEventListener('change', updateProgress);
  });

  // Load when page opens
  window.addEventListener('load', loadSavedProgress);






  //FAQ 2//

document.addEventListener('DOMContentLoaded', () => {
  const questions = document.querySelectorAll('.question');

  questions.forEach(question => {
    question.addEventListener('click', () =>{
const answer = question.nextElementSibling;
    const isOpen = answer.classList.contains('show');

    document.querySelectorAll('.answer').forEach(ans =>{
      ans.classList.remove('show');
    });
    document.querySelectorAll('question').forEach(q =>{
      q.classList.remove('active');
    });
if(!isOpen){
  answer.classList.add('show');
  question.classList.add('active');
}
    });
    
  });

});


// WhatsApp icon//

document.addEventListener('DOMContentLoaded',() => {
  const bubble = document.querySelector('.whatsapp-bubble');

setTimeout(() => {
  if(bubble) {
    bubble.style.opacity = '0';
    bubble.style.transform = 'translateY(10px)';
    bubble.style.transiction = 'opacity 0 .6s ease, transform 0.6s ease';

  }
},8000);

const container = document.querySelector('.whatsapp-container');
if(container && bubble) {
container.addEventListener('mouseenter', () => {
  bubble.style.opacity = '1';
  bubble.style.transform = 'translateY(0)';

});
container.addEventListener('mouseleave', () => {
setTimeout(() =>{
  bubble.style.opacity = '0';
  bubble.style.transform = 'translateY(10px)';
},2000);
});
}
});



// Form submission
const form = document.getElementById('registrationForm');

form.addEventListener('submit', e => {
    e.preventDefault();

    document.querySelectorAll('.error').forEach(el => el.style.display = 'none');

    let valid = true;

    // Basic required fields
    if (document.getElementById('fullName').value.trim().length < 3) {
        document.getElementById('nameError').style.display = 'block';
        valid = false;
    }

    const email = document.getElementById('email').value.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        document.getElementById('emailError').style.display = 'block';
        valid = false;
    }

    // You can add more specific validation here (phone length, etc.)

    if (!valid) return;

    // Fake submission
    const submitBtn = form.querySelector('button[type="submit"]');
    const original = submitBtn.innerHTML;
    submitBtn.disabled = true;
    submitBtn.innerHTML = 'Submitting application...';

    setTimeout(() => {
        submitBtn.innerHTML = original;
        submitBtn.disabled = false;

        document.getElementById('successModal').classList.remove('hidden');
        
        // Optional: form.reset();
    }, 1400);
});

function hideModal() {
    document.getElementById('successModal').classList.add('hidden');
}

// Auto-focus
setTimeout(() => {
    document.getElementById('fullName')?.focus();
}, 800);