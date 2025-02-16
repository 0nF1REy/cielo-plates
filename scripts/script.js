document.addEventListener("DOMContentLoaded", function () {
  // =========================================================================
  //  CAROUSEL
  // =========================================================================
  const carouselWrapper = document.querySelector(".carousel-wrapper");
  const images = document.querySelectorAll(
    ".carousel-wrapper .image-container"
  );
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

  nextBtn.addEventListener("click", function () {
    index = (index + 1) % totalImages;
    updateCarousel();
  });

  prevBtn.addEventListener("click", function () {
    index = (index - 1 + totalImages) % totalImages;
    updateCarousel();
  });

  startAutoSlide();

  // =========================================================================
  //  SEARCH
  // =========================================================================
  const searchInput = document.getElementById("searchInput");
  const gridItems = document.querySelectorAll(".grid-item");

  searchInput.addEventListener("input", function () {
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

    // Reinicia o carrossel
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
});

  // =========================================================================
  // SECTION 02 - CATEGORY SCROLL
  // =========================================================================
  const categoryList = document.querySelector(".category-list");
  const scrollLeftBtn = document.getElementById("scrollLeftBtn");
  const scrollRightBtn = document.getElementById("scrollRightBtn");

  scrollLeftBtn.addEventListener("click", () => {
    categoryList.scrollLeft -= 200; 
  });

  scrollRightBtn.addEventListener("click", () => {
    categoryList.scrollLeft += 200; 
  });