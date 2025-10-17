 function setEqualHeights() {
  const slides = document.querySelectorAll(".swiper-slide");
  if (slides.length === 0) return;

  let maxHeight = 0;

   slides.forEach(slide => {
    slide.style.transition = 'none';
    slide.style.height = 'auto';
  });

   slides[0].offsetHeight;

  setTimeout(() => {
     slides.forEach(slide => {
      const slideHeight = Math.max(
        slide.scrollHeight,
        slide.offsetHeight,
        slide.clientHeight
      );
      maxHeight = Math.max(maxHeight, slideHeight);
    });

     let minHeight;
    if (window.innerWidth <= 480) {
      minHeight = 800;
    } else if (window.innerWidth <= 768) {
      minHeight = 900;
    } else if (window.innerWidth <= 1100) {
      minHeight = 1000;
    } else {
      minHeight = 600;
    }

    const finalHeight = Math.max(maxHeight + 20, minHeight);

     slides.forEach((slide, index) => {
      setTimeout(() => {
        slide.style.transition = 'height 0.3s ease-in-out';
        slide.style.height = `${finalHeight}px`;
      }, index * 10);
    });
  }, 50);
}

 let swiper;
function initSwiper() {
  swiper = new Swiper(".mySwiper", {
    slidesPerView: "auto",
    centeredSlides: true,
    spaceBetween: 30,
    grabCursor: true,
    loop: false,
    autoHeight: false,
    speed: 400,
    effect: 'slide',
    on: {
      init: function() {
        setTimeout(setEqualHeights, 100);
        setTimeout(setEqualHeights, 300);
        setTimeout(setEqualHeights, 500);
      },
      slideChangeTransitionStart: function() {
        const slides = document.querySelectorAll(".swiper-slide");
        slides.forEach(slide => {
          slide.style.transition = 'none';
        });
      },
      slideChangeTransitionEnd: function() {
        setTimeout(setEqualHeights, 100);
      }
    }
  });
}

 function initCustomLinks() {
  const links = document.querySelectorAll(".custom-links a");
  if (links.length === 0) return;

  links.forEach(link => {
    link.addEventListener("click", function(e) {
      e.preventDefault();
      const slideIndex = parseInt(this.dataset.slide);

      if (swiper && !isNaN(slideIndex)) {
        links.forEach(l => l.classList.remove("active"));
        this.classList.add("active");

        swiper.slideTo(slideIndex);

        setTimeout(setEqualHeights, 500);
      }
    });
  });
}

 function initSlideChangeHandler() {
  if (!swiper) return;

  swiper.on("slideChange", function() {
    const links = document.querySelectorAll(".custom-links a");
    links.forEach(l => l.classList.remove("active"));
    const currentIndex = swiper.realIndex;
    if (links[currentIndex]) {
      links[currentIndex].classList.add("active");
    }
  });
}

 function initToggle() {
  const options = document.querySelectorAll(".toggle-option");
  const highlight = document.querySelector(".toggle-highlight");

  if (options.length === 0 || !highlight) return;

  options.forEach((option, index) => {
    option.addEventListener("click", () => {
      const activeOption = document.querySelector(".toggle-option.active");
      if (activeOption) {
        activeOption.classList.remove("active");
      }
      option.classList.add("active");

      highlight.style.transform = `translateX(${index * 100}%)`;
    });
  });
}

 function initRangeSlider() {
  const slider = document.getElementById("rangeSlider");
  const amount = document.getElementById("amount");
  const scale = document.getElementById("scale");

  if (!slider || !amount || !scale) return;

  const min = parseInt(slider.min);
  const max = parseInt(slider.max);
  const step = parseInt(slider.step);

  scale.innerHTML = '';

  for (let i = min; i <= max; i += step) {
    const tick = document.createElement("div");
    tick.classList.add("tick");

    if (i % 1000 === 0) {
      tick.classList.add("major");
      tick.innerHTML = `<div class="line"></div><span>${i}</span>`;
    } else {
      tick.classList.add("minor");
      tick.innerHTML = `<div class="line"></div>`;
    }

    const percent = ((i - min) / (max - min)) * 100;
    tick.style.left = `${percent}%`;
    scale.appendChild(tick);
  }
  const percent = ((i - min) / (max - min)) * 100;
  tick.style.left = `${percent}%`;
  scale.appendChild(tick)

   function calculatePrice(value) {
    return (value * 0.1498).toFixed(2);
  }

   function updateSliderFill(value) {
    const percent = ((value - min) / (max - min)) * 100;
    slider.style.background = `linear-gradient(to right, #3A00B2 ${percent}%, rgba(221, 221, 221, 1) ${percent}%)`;
  }
  
   updateSliderFill(slider.value);
  amount.textContent = `${calculatePrice(slider.value)} €`;

  slider.addEventListener("input", () => {
    amount.textContent = `${calculatePrice(slider.value)} €`;
    updateSliderFill(slider.value);
  });
}

 function initAccordions() {
  const accordions = document.querySelectorAll(".accordion-button");
  accordions.forEach(accordion => {
    accordion.addEventListener("click", () => {
      setTimeout(setEqualHeights, 350);
    });
  });
}
 
function initMenuToggle() {
  const menuToggle = document.querySelector(".menu-toggle");
  const menu = document.querySelector(".menu");

  if (!menuToggle || !menu) return;

  menuToggle.addEventListener("click", (e) => {
    e.stopPropagation();
    menu.classList.toggle("active");
  });

  document.addEventListener("click", (e) => {
    if (!menu.contains(e.target) && !menuToggle.contains(e.target)) {
      menu.classList.remove("active");
    }
  });
}
 

 let resizeTimeout;
let isResizing = false;
function handleResize() {
  if (isResizing) return;

  isResizing = true;
  clearTimeout(resizeTimeout);

  resizeTimeout = setTimeout(() => {
    setEqualHeights();
    isResizing = false;
  }, 200);
}
 

 let heightCalculationInProgress = false;
const originalSetEqualHeights = setEqualHeights;
setEqualHeights = function() {
  if (heightCalculationInProgress) return;

  heightCalculationInProgress = true;
  originalSetEqualHeights();

  setTimeout(() => {
    heightCalculationInProgress = false;
  }, 400);
};

 document.addEventListener("DOMContentLoaded", () => {
  const style = document.createElement('style');
  style.textContent = `
    .swiper-slide {
      transition: height 0.3s ease-in-out;
    }
    .swiper-slide-transition {
      transition: none !important;
    }
  `;
  document.head.appendChild(style);

   initSwiper();
  initCustomLinks();
  initSlideChangeHandler();
  initToggle();
  initRangeSlider();
  initAccordions();
  initMenuToggle();

   setTimeout(setEqualHeights, 200);
  setTimeout(setEqualHeights, 400);
  setTimeout(setEqualHeights, 600);
});

 window.addEventListener("load", () => {
  setTimeout(setEqualHeights, 200);
  setTimeout(setEqualHeights, 400);

  const images = document.querySelectorAll('img, svg');
  let loadedImages = 0;

  images.forEach(img => {
    if (img.complete) {
      loadedImages++;
    } else {
      img.addEventListener('load', () => {
        loadedImages++;
        if (loadedImages === images.length) {
          setTimeout(setEqualHeights, 100);
        }
      });
    }
  });

  if (loadedImages === images.length) {
    setTimeout(setEqualHeights, 100);
  }
});
if (loadedImages === images.length){
  setTimeout(setEqualHeights, 100);
}
 window.addEventListener("resize", handleResize);
