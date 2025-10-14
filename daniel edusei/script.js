  // Hero Slideshow Functionality
  let currentSlide = 0;
  const slides = document.querySelectorAll('.hero-slide');
  const heroDots = document.querySelectorAll('.hero-dot');
  const totalSlides = slides.length;

  function showSlide(index) {
      // Remove active class from all slides and dots
      slides.forEach(slide => slide.classList.remove('active'));
      heroDots.forEach(dot => dot.classList.remove('active'));
      
      // Add active class to current slide and dot
      slides[index].classList.add('active');
      heroDots[index].classList.add('active');
  }

  function changeSlide(direction) {
      currentSlide += direction;
      
      if (currentSlide >= totalSlides) {
          currentSlide = 0;
      } else if (currentSlide < 0) {
          currentSlide = totalSlides - 1;
      }
      
      showSlide(currentSlide);
  }

  function goToSlide(index) {
      currentSlide = index;
      showSlide(currentSlide);
  }

  // Auto-advance slideshow every 5 seconds
  setInterval(() => {
      changeSlide(1);
  }, 5000);

  // Hero dots click functionality
  heroDots.forEach((dot, index) => {
      dot.addEventListener('click', () => {
          goToSlide(index);
      });
  });

  // Gallery Tab Functionality
  const tabButtons = document.querySelectorAll('.tab-button');
  const tabContents = document.querySelectorAll('.gallery-tab-content');

  tabButtons.forEach(button => {
      button.addEventListener('click', () => {
          const targetTab = button.getAttribute('data-tab');
          
          // Remove active class from all buttons and contents
          tabButtons.forEach(btn => btn.classList.remove('active'));
          tabContents.forEach(content => content.classList.remove('active'));
          
          // Add active class to clicked button and corresponding content
          button.classList.add('active');
          document.getElementById(targetTab + '-content').classList.add('active');
      });
  });
  
  
function toggleText() {
    const moreText = document.getElementById("more-text");
    const btn = document.querySelector(".show-more-btn");

    if (moreText.style.display === "none" || moreText.style.display === "") {
        moreText.style.display = "inline";
        btn.textContent = "Show less";
    } else {
        moreText.style.display = "none";
        btn.textContent = "Show more";
    }
}



  // Gallery Items Click Functionality
  const galleryItems = document.querySelectorAll('.gallery-item, .video-item');
  
  galleryItems.forEach(item => {
      item.addEventListener('click', () => {
          const index = item.getAttribute('data-index');
          const isVideo = item.classList.contains('video-item');
          
          if (isVideo) {
              alert(`Playing video ${parseInt(index) + 1}: ${item.querySelector('h4').textContent}`);
          } else {
              alert(`Viewing image ${parseInt(index) + 1}`);
          }
      });
  });

  // Gallery Pagination Dots
  const galleryDots = document.querySelectorAll('.gallery .dot');
  
  galleryDots.forEach((dot, index) => {
      dot.addEventListener('click', () => {
          // Remove active class from all dots
          galleryDots.forEach(d => d.classList.remove('active'));
          
          // Add active class to clicked dot
          dot.classList.add('active');
          
          // Here you would implement the logic to show different gallery pages
          console.log(`Showing gallery page ${index + 1}`);
      });
  });

 
  function toggleLifeLawText() {
      const moreText = document.getElementById("life-law-more");
      const btn = document.querySelector(".life-law-btn");
  
      if (moreText.style.display === "none" || moreText.style.display === "") {
          moreText.style.display = "block";
          btn.textContent = "Show less";
      } else {
          moreText.style.display = "none";
          btn.textContent = "Learn more";
      }
  }
  
  

  // Close modal when clicking outside of it
  document.getElementById('lifeLawModal').addEventListener('click', function(e) {
      if (e.target === this) {
          closeModal();
      }
  });

  // Close modal with Escape key
  document.addEventListener('keydown', function(e) {
      if (e.key === 'Escape') {
          closeModal();
      }
  });

  // Smooth scrolling for navigation links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function (e) {
          e.preventDefault();
          const target = document.querySelector(this.getAttribute('href'));
          if (target) {
              target.scrollIntoView({
                  behavior: 'smooth',
                  block: 'start'
              });
          }
      });
  });
