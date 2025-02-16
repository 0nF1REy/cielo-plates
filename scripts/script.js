document.addEventListener("DOMContentLoaded", function() {
  // -------------------------------------------------------------------------
  //  CAROUSEL
  // -------------------------------------------------------------------------
  const carouselWrapper = document.querySelector(".carousel-wrapper");
  const images = document.querySelectorAll(".carousel-wrapper .image-container");
  const prevBtn = document.getElementById("prevBtn");
  const nextBtn = document.getElementById("nextBtn");

  let index = 0;
  let totalImages = images.length;
  let autoSlideInterval;

  function updateCarousel() {
    const offset = -index * 100;
    carouselWrapper.style.transform = `translateX(${offset}%)`;
  }

  function startAutoSlide() {
    autoSlideInterval = setInterval(() => {
      index = (index + 1) % totalImages;
      updateCarousel();
    }, 5000);
  }

  function stopAutoSlide() {
    clearInterval(autoSlideInterval);
  }

  nextBtn.addEventListener("click", function() {
    index = (index + 1) % totalImages;
    updateCarousel();
  });

  prevBtn.addEventListener("click", function() {
    index = (index - 1 + totalImages) % totalImages;
    updateCarousel();
  });

  startAutoSlide();

  // -------------------------------------------------------------------------
  //  SEARCH
  // -------------------------------------------------------------------------
  const searchInput = document.getElementById("searchInput");
  const gridItems = document.querySelectorAll(".grid-item");

  searchInput.addEventListener("input", function() {
    const searchTerm = searchInput.value.toLowerCase();
    let visibleCount = 0;

    gridItems.forEach((gridItem) => {
      const recipeNameElement = gridItem.querySelector(".recipe-name");
      let shouldShow = false;

      if (recipeNameElement) {
        const recipeName = recipeNameElement.textContent.toLowerCase();
        shouldShow = recipeName.includes(searchTerm);
      }

      if (shouldShow) {
        gridItem.classList.remove("hidden");
        visibleCount++;
      } else {
        gridItem.classList.add("hidden");
      }
    });

    if (visibleCount === 0) {
      prevBtn.style.display = "none";
      nextBtn.style.display = "none";
      stopAutoSlide();
    } else {
      prevBtn.style.display = prevBtn.style.display || "block";
      nextBtn.style.display = nextBtn.style.display || "block";
      restartAutoSlide();
    }

    index = 0;
    totalImages = document.querySelectorAll(".grid-item:not(.hidden)").length;
    updateCarousel();
  });

  function restartAutoSlide() {
    stopAutoSlide();
    if (totalImages > 0) {
      startAutoSlide();
    }
  }

  // -------------------------------------------------------------------------
  // SECTION 02 - CATEGORY SCROLL
  // -------------------------------------------------------------------------
  const categoryList = document.querySelector(".category-list");
  const scrollLeftBtn = document.getElementById("scrollLeftBtn");
  const scrollRightBtn = document.getElementById("scrollRightBtn");

  scrollLeftBtn.addEventListener("click", () => {
    categoryList.scrollLeft -= 200;
  });

  scrollRightBtn.addEventListener("click", () => {
    categoryList.scrollLeft += 200;
  });

  // -------------------------------------------------------------------------
  //  PAGE RELEASE ANIMATION
  // -------------------------------------------------------------------------
  function animateOpacity(element, duration, easing) {
    let start = null;

    function animation(currentTime) {
      if (start === null) start = currentTime;
      const timeElapsed = currentTime - start;
      const progress = Math.min(timeElapsed / duration, 1);
      const easedProgress = easing(progress);
      element.style.opacity = easedProgress;

      if (timeElapsed < duration) {
        requestAnimationFrame(animation);
      }
    }
    requestAnimationFrame(animation);
  }

  function cubicBezier(p0, p1, p2, p3) {
    return function(t) {
      const u = 1 - t;
      const tt = t * t;
      const uu = u * u;
      const uuu = uu * u;
      const ttt = tt * t;

      let p = uuu * p0;
      p += 3 * uu * t * p1;
      p += 3 * u * tt * p2;
      p += ttt * p3;
      return p;
    };
  }

  const myCubicBezier = cubicBezier(0.64, 0.57, 0.67, 1.53);
  const page = document.getElementById("page_release");

  animateOpacity(page, 1000, myCubicBezier);
});