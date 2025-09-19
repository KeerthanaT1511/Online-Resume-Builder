const images = document.querySelectorAll('#right img');
  let index = 0;

  function showNextImage() {
    images[index].classList.remove('active');
    index = (index + 1) % images.length;
    images[index].classList.add('active');
  }
  setInterval(showNextImage, 1000);



    document.addEventListener("DOMContentLoaded", function () {
      AOS.init({
        duration: 2000,   // animation duration
        offset: 100,      // how far before element is visible
        once: false       // animation happens only once
      });
    });

  const backToTopBtn = document.getElementById("backToTop");

  // Show button when scroll > 100px
  window.addEventListener("scroll", () => {
    if (window.scrollY > 100) {
      backToTopBtn.classList.add("show");
    } else {
      backToTopBtn.classList.remove("show");
    }
  });

  // Scroll smoothly to top when clicked
  backToTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

