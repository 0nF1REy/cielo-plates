document.addEventListener("DOMContentLoaded", function () {
  // -------------------------------------------------------------------------
  //  CAROUSEL
  // -------------------------------------------------------------------------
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
    carouselWrapper.style.transform = `translateX(${-index * 100}%)`;
  }

  function startAutoSlide() {
    stopAutoSlide();
    autoSlideInterval = setInterval(() => {
      index = (index + 1) % totalImages;
      updateCarousel();
    }, 5000);
  }

  function stopAutoSlide() {
    clearInterval(autoSlideInterval);
  }

  prevBtn?.addEventListener("click", () => {
    index = (index - 1 + totalImages) % totalImages;
    updateCarousel();
  });

  nextBtn?.addEventListener("click", () => {
    index = (index + 1) % totalImages;
    updateCarousel();
  });

  startAutoSlide();

  // -------------------------------------------------------------------------
  //  SEARCH
  // -------------------------------------------------------------------------
  const searchInput = document.getElementById("searchInput");
  const gridItems = document.querySelectorAll(".grid-item");

  searchInput?.addEventListener("input", function () {
    const searchTerm = searchInput.value.trim().toLowerCase();
    let visibleCount = 0;

    gridItems.forEach((gridItem) => {
      const recipeNameElement = gridItem.querySelector(".recipe-name");
      const recipeName = recipeNameElement?.textContent.toLowerCase() || "";
      const shouldShow = recipeName.includes(searchTerm);

      gridItem.classList.toggle("hidden", !shouldShow);
      if (shouldShow) visibleCount++;
    });

    prevBtn?.style.setProperty("display", visibleCount ? "block" : "none");
    nextBtn?.style.setProperty("display", visibleCount ? "block" : "none");

    totalImages = document.querySelectorAll(".grid-item:not(.hidden)").length;
    index = 0;
    updateCarousel();
    if (visibleCount) startAutoSlide();
    else stopAutoSlide();
  });

  // -------------------------------------------------------------------------
  //  SECTION 02 - CATEGORY SCROLL
  // -------------------------------------------------------------------------
  const categoryList = document.querySelector(".category-list");
  const scrollLeftBtn = document.getElementById("scrollLeftBtn");
  const scrollRightBtn = document.getElementById("scrollRightBtn");
  const scrollAmount = 200;

  scrollLeftBtn?.addEventListener(
    "click",
    () => (categoryList.scrollLeft -= scrollAmount)
  );
  scrollRightBtn?.addEventListener(
    "click",
    () => (categoryList.scrollLeft += scrollAmount)
  );

  // -------------------------------------------------------------------------
  //  LAZY LOADING
  // -------------------------------------------------------------------------
  const lazyLoadImages = () => {
    const images = document.querySelectorAll('img:not([loading="lazy"])');
    images.forEach((img) => {
      img.dataset.src = img.src;
      img.src = "";
      img.classList.add("lazy-load");
    });

    const lazyImages = document.querySelectorAll("img.lazy-load");

    const loadImage = (image) => {
      image.onload = () => image.classList.remove("lazy-load");
      image.onerror = () => console.error("Erro ao carregar imagem:", image);
      image.src = image.dataset.src;
    };

    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            loadImage(entry.target);
            observer.unobserve(entry.target);
          }
        });
      });
      lazyImages.forEach((img) => observer.observe(img));
    } else {
      lazyImages.forEach(loadImage);
    }
  };

  lazyLoadImages();

  // -------------------------------------------------------------------------
  //  PAGE RELEASE ANIMATION
  // -------------------------------------------------------------------------
  function animateOpacity(element, duration, easing) {
    element.style.display = "block";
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
    return function (t) {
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

  const myCubicBezier = cubicBezier(0.33, 0.66, 0.66, 1);
  const page = document.getElementById("page_release");

  if (page) {
    page.style.opacity = "0";
    page.style.display = "block";
    animateOpacity(page, 1200, myCubicBezier);
  }
});

// =====================================================================
//  FUNCIONALIDADE: EXIBIÇÃO/OCULTAÇÃO DO BOTÃO "IR PARA O TOPO"
// =====================================================================
window.addEventListener("scroll", function () {
  const scrollTopButton = document.getElementById("scrollTopButton");
  if (window.scrollY > 200) {
    scrollTopButton.style.display = "block";
  } else {
    scrollTopButton.style.display = "none";
  }
});

// =====================================================================
//  FUNCIONALIDADE: ROLAGEM SUAVE PARA O TOPO DA PÁGINA
// =====================================================================
document
  .getElementById("scrollTopButton")
  .addEventListener("click", function () {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  });

// =====================================================================
//  FUNCIONALIDADE: BLOQUEIO DO MENU DE CONTEXTO (CLIQUE: BOTÃO DIREITO)
// =====================================================================
document.addEventListener("contextmenu", function (event) {
  event.preventDefault();

  console.info(
    "Context menu (botão direito do mouse) desabilitado para proteger o conteúdo."
  );

  const mensagem = document.createElement("div");
  mensagem.textContent =
    "A funcionalidade do botão direito do mouse foi desabilitada nesta página.";

  mensagem.style.cssText = `
    position: fixed;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    background-color: rgba(0, 0, 0, 0.89);
    color: white;
    padding: 10px 20px;
    border-radius: 5px;
    z-index: 9999;
    font-size: 16px;
    `;

  document.body.appendChild(mensagem);

  setTimeout(() => {
    document.body.removeChild(mensagem);
  }, 3000);
});

// =====================================================================
//  FUNCIONALIDADE: SALVA POSIÇÃO DE ROLAGEM ANTES DO FECHAMENTO DA PÁG.
// =====================================================================
window.addEventListener("beforeunload", function () {
  try {
    const scrollPosition = window.scrollY;
    if (typeof scrollPosition === "number") {
      localStorage.setItem("scrollPosition", String(scrollPosition));
    } else {
      console.warn(
        "Scroll position is not a number.  Not saving scroll position."
      );
    }
  } catch (error) {
    console.error("Error saving scroll position to localStorage:", error);
  }
});

// =====================================================================
//  FUNCIONALIDADE: RECUPERAÇÃO DA POSIÇÃO DE ROLAGEM AO CARREGAR A PÁG.
// =====================================================================
window.addEventListener("load", function () {
  try {
    const savedScrollPosition = localStorage.getItem("scrollPosition");

    if (savedScrollPosition) {
      const parsedScrollPosition = Number(savedScrollPosition);

      if (!isNaN(parsedScrollPosition)) {
        window.scrollTo(0, parsedScrollPosition);
      } else {
        console.warn(
          "Invalid scroll position found in localStorage:",
          savedScrollPosition
        );
        localStorage.removeItem("scrollPosition");
      }
    }
  } catch (error) {
    console.error("Error retrieving scroll position from localStorage:", error);
  }
});
