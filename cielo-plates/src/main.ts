import './style.css'
// import typescriptLogo from './typescript.svg'
// import viteLogo from '/vite.svg'
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.min.js';
import 'bootstrap-icons/font/bootstrap-icons.min.css';
import './assets/icons/fontawesome/css/all.min.css';
import cieloLogo02 from './assets/images/cielo-plates-logotipo-02.png';
import cieloLogo01 from './assets/images/cielo-plates-logotipo-01.png';
import spaghetti from './assets/images/spaghetti-all-amatriciana.jpg';
import gnocchi from './assets/images/gnocchi-sorrentina.jpg';
import brownies from './assets/images/brownies.jpg';
import tiramisu from './assets/images/tiramisu.jpg';
import tortaLimone from './assets/images/torta-soffice-al-limone.jpg';
import salmone from './assets/images/filetto-di-salmone-in-padella.jpg';
import alanRyan from './assets/images/alan-ryan.jpg';

document.querySelector<HTMLDivElement>('#app')!.innerHTML = `
  <div>
   <!-- ===== CONTEÚDO ===== -->

    <!-- ===== botão para o topo ===== -->
    <div id="scrollTopButton">
      <i class="bi bi-arrow-up-short"></i>
    </div>

    <!-- ===== header ===== -->
    <header>
      <div>
        <div class="logotipo-container">
          <a href="./">
            <img
              src="${cieloLogo02}"
              alt="Cielo Plates | logotipo"
          /></a>
          <a href="./">
            <img
              src="${cieloLogo01}"
              alt="Cielo Plates | logotipo"
          /></a>
        </div>
        <div class="search-container">
          <i class="fa-solid fa-magnifying-glass"></i>
          <input
            type="text"
            id="searchInput"
            placeholder="Encontre a receita perfeita para o seu paladar e inspire-se na cozinha"
          />
        </div>

        <div class="user-container">
          <a href="#">
            <i class="fa-solid fa-user"></i>
          </a>
        </div>
      </div>
    </header>
    <nav>
      <ul class="menu">
        <li>
          <a href="#" data-name="Receitas por Categoria"
            >Receitas por Categoria</a
          >
        </li>
        <li><a href="#" data-name="Chefes do Cielo">Chefes do Cielo</a></li>
        <li>
          <a href="#" data-name="Receitas Mais Populares"
            >Receitas Mais Populares</a
          >
        </li>
        <li>
          <a href="#" data-name="Técnicas Culinárias">Técnicas Culinárias</a>
        </li>
        <li><a href="#" data-name="Dicas e Artigos">Dicas e Artigos</a></li>
        <li>
          <a href="#" data-name="História da Gastronomia"
            >História da Gastronomia</a
          >
        </li>
        <li>
          <a href="#" data-name="Sobre o Cielo Plates">Sobre o Cielo Plates</a>
        </li>
        <li>
          <a href="#" data-name="Assinatura Premium">Assinatura Premium</a>
        </li>
      </ul>
    </nav>
    <!-- ===== main ===== -->
    <main>
      <section class="sections" id="section-01">
        <h1>Destaques</h1>
        <div class="grid-container">
          <div class="grid-item main-carousel">
            <div class="carousel-container">
              <div class="carousel-wrapper">
                <div class="image-container">
                  <img
                    src="${spaghetti}"
                    alt="spaghetti all amatriciana"
                    id="01"
                  />
                  <div class="image-overlay">
                    <h3 class="recipe-name">Spaghetti all' Amatriciana</h3>
                    <div class="recipe-info-container">
                      <div class="author-info">
                        <img
                          src="${alanRyan}"
                          alt="Alan Ryan"
                          class="author-photo"
                        />
                        <p class="author-name">
                          <span>Receita de</span>
                          <span>Alan Ryan</span>
                        </p>
                      </div>
                      <a href="../recipe.html" class="view-recipe-btn"
                        >Ver Receita</a
                      >
                    </div>
                  </div>
                </div>
                <div class="image-container">
                  <img
                    src="${gnocchi}"
                    alt="gnocchi sorrentina"
                    id="02"
                  />
                  <div class="image-overlay">
                    <h3 class="recipe-name">Gnocchi alla Sorrentina</h3>
                    <div class="author-info">
                      <img
                        src="${alanRyan}"
                        alt="Alan Ryan"
                        class="author-photo"
                      />
                      <p class="author-name">
                        <span>Receita de</span>
                        <span>Alan Ryan</span>
                      </p>
                    </div>
                  </div>
                </div>
                <div class="image-container">
                  <img
                    src="${brownies}"
                    alt="brownies"
                    id="03"
                  />
                  <div class="image-overlay">
                    <h3 class="recipe-name">Brownies</h3>
                    <div class="author-info">
                      <img
                        src="${alanRyan}"
                        alt="Alan Ryan"
                        class="author-photo"
                      />
                      <p class="author-name">
                        <span>Receita de</span>
                        <span>Alan Ryan</span>
                      </p>
                    </div>
                  </div>
                </div>
                <div class="image-container">
                  <img
                    src="${tiramisu}"
                    alt="tiramisu"
                    id="04"
                  />
                  <div class="image-overlay">
                    <h3 class="recipe-name">Tiramisu</h3>
                    <div class="author-info">
                      <img
                        src="${alanRyan}"
                        alt="Alan Ryan"
                        class="author-photo"
                      />
                      <p class="author-name">
                        <span>Receita de</span>
                        <span>Alan Ryan</span>
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div class="carousel-controls">
                <button id="prevBtn">
                  <i class="fa-solid fa-chevron-left"></i>
                </button>
                <button id="nextBtn">
                  <i class="fa-solid fa-chevron-right"></i>
                </button>
              </div>
            </div>
          </div>
          <div class="other-recipes">
            <div class="grid-item secondary-image-1">
              <div class="image-container">
                <img
                  src="${tortaLimone}"
                  alt="torta soffice al limone"
                  id="05"
                />
                <div class="image-overlay">
                  <h3 class="recipe-name">Torta Soffice al Limone</h3>
                  <div class="author-info">
                    <img
                      src="${alanRyan}"
                      alt="Alan Ryan"
                      class="author-photo"
                    />
                    <p class="author-name">
                      <span>Receita de</span>
                      <span>Alan Ryan</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div class="grid-item secondary-image-2">
              <div class="image-container">
                <img
                  src="${salmone}"
                  alt="filetto di salmone in padella"
                  id="06"
                />
                <div class="image-overlay">
                  <h3 class="recipe-name">Filetto di Salmone in Padella</h3>
                  <div class="author-info">
                    <img
                      src="${alanRyan}"
                      alt="Alan Ryan"
                      class="author-photo"
                    />
                    <p class="author-name">
                      <span>Receita de</span>
                      <span>Alan Ryan</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section class="sections" id="section-02">
        <h1>Oferecemos</h1>
        <div class="category-container">
          <div class="category-list">
            <div class="category-group">
              <h2>Aperitivos</h2>
              <ul>
                <li>Aperitivos rápidos</li>
                <li>Pizzas e focaccias</li>
                <li>Pães</li>
                <li>Finger food</li>
                <li>Tortas salgadas</li>
                <li>Pratos únicos</li>
                <li>Saladas</li>
              </ul>
            </div>
            <div class="category-group">
              <h2>Pratos principais</h2>
              <ul>
                <li>Massa fresca</li>
                <li>Massas</li>
                <li>Pratos principais rápidos</li>
                <li>Grandes clássicos</li>
                <li>Massas saborosas</li>
                <li>Receitas ao forno</li>
                <li>Nhoques</li>
              </ul>
            </div>
            <div class="category-group">
              <h2>Segundos pratos</h2>
              <ul>
                <li>Carnes</li>
                <li>Peixes</li>
                <li>Fáceis e rápidos</li>
                <li>Pratos vegetarianos</li>
                <li>Acompanhamentos</li>
                <li>Fritos</li>
                <li>Arroz</li>
              </ul>
            </div>
            <div class="category-group">
              <h2>Sobremesas</h2>
              <ul>
                <li>Biscoitos</li>
                <li>Pequena confeitaria</li>
                <li>Bolos</li>
                <li>Doces rápidos</li>
                <li>Chocolate</li>
                <li>Bolos rápidos</li>
                <li>Geleias</li>
              </ul>
            </div>
            <div class="category-group">
              <h2>Receitas especiais</h2>
              <ul>
                <li>Sem glúten</li>
                <li>Sem lactose</li>
                <li>Veganas</li>
                <li>Fitness e saudáveis</li>
                <li>Receitas para crianças</li>
                <li>Baixo teor de carboidratos</li>
                <li>Sem açúcar</li>
              </ul>
            </div>
          </div>
          <button id="scrollLeftBtn" aria-label="Scroll Left">
            <i class="fas fa-chevron-left"></i>
          </button>
          <button id="scrollRightBtn" aria-label="Scroll Right">
            <i class="fas fa-chevron-right"></i>
          </button>
        </div>
      </section>
    </main>
    <!-- ===== footer ===== -->
    <footer class="main-footer">
      <div class="footer-content">
        <div class="footer-section">
          <h4>Sobre o Cielo Plates</h4>
          <p>
            Descubra receitas deliciosas e saudáveis para todos os gostos. Nossa
            missão é inspirar você a cozinhar com paixão e criatividade.
          </p>
        </div>

        <div class="footer-section">
          <h4>Redes Sociais</h4>
          <div class="social-links">
            <a href="#" aria-label="Facebook"
              ><i class="fab fa-facebook"></i
            ></a>
            <a href="#" aria-label="Twitter"><i class="fab fa-twitter"></i></a>
            <a href="#" aria-label="Instagram"
              ><i class="fab fa-instagram"></i
            ></a>
            <a href="#" aria-label="Pinterest"
              ><i class="fab fa-pinterest"></i
            ></a>
          </div>
        </div>

        <div class="footer-section">
          <h4>Newsletter</h4>
          <p>
            Assine nossa newsletter para receber as últimas receitas e
            novidades.
          </p>
          <form action="#" method="">
            <input type="email" name="email" placeholder="Seu email" required />
            <button type="submit">Assinar</button>
          </form>
        </div>
      </div>
      <div class="footer-bottom">
        <p>© 2025 Cielo Plates. Todos os direitos reservados.</p>
        <p>
          Desenvolvido com <i class="fas fa-heart"></i> por Alan Ryan da Silva
          Domingues
        </p>
      </div>
    </footer>
  </div>
`

// -------------------------------------------------------------------------
//  CAROUSEL
// -------------------------------------------------------------------------
const carouselWrapper = document.querySelector<HTMLElement>(".carousel-wrapper");
const images = document.querySelectorAll<HTMLElement>(
    ".carousel-wrapper .image-container"
);
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

let index: number = 0;
let totalImages: number = images.length;
let autoSlideInterval: any;

function updateCarousel() {
    carouselWrapper!.style.transform = `translateX(${-index * 100}%)`;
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
const searchInput = document.getElementById("searchInput") as HTMLInputElement;
const gridItems = document.querySelectorAll(".grid-item");

searchInput?.addEventListener("input", function () {
    const searchTerm = searchInput.value.trim().toLowerCase();
    let visibleCount: number = 0;

    gridItems.forEach((gridItem) => {
        const recipeNameElement = gridItem.querySelector(".recipe-name");
        const recipeName = recipeNameElement?.textContent?.toLowerCase() || "";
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
const categoryList = document.querySelector<HTMLElement>(".category-list");
const scrollLeftBtn = document.getElementById("scrollLeftBtn");
const scrollRightBtn = document.getElementById("scrollRightBtn");
const scrollAmount = 200;

scrollLeftBtn?.addEventListener(
    "click",
    () => (categoryList!.scrollLeft -= scrollAmount)
);
scrollRightBtn?.addEventListener(
    "click",
    () => (categoryList!.scrollLeft += scrollAmount)
);

// -------------------------------------------------------------------------
//  LAZY LOADING
// -------------------------------------------------------------------------
const lazyLoadImages = () => {
    const images = document.querySelectorAll<HTMLImageElement>('img:not([loading="lazy"])');
    images.forEach((img) => {
        img.dataset.src = img.src;
        img.src = "";
        img.classList.add("lazy-load");
    });

    const lazyImages = document.querySelectorAll<HTMLImageElement>("img.lazy-load");

    const loadImage = (image: HTMLImageElement) => {
        image.onload = () => image.classList.remove("lazy-load");
        image.onerror = () => console.error("Erro ao carregar imagem:", image);
        image.src = image.dataset.src!;
    };

    if ("IntersectionObserver" in window) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    loadImage(entry.target as HTMLImageElement);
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
function animateOpacity(element: HTMLElement, duration: number, easing: (t: number) => number) {
    element.style.display = "block";
    let start: number | null = null;
    function animation(currentTime: number) {
        if (start === null) start = currentTime;
        const timeElapsed = currentTime - start;
        const progress = Math.min(timeElapsed / duration, 1);
        const easedProgress = easing(progress);
        element.style.opacity = easedProgress.toString();

        if (timeElapsed < duration) {
            requestAnimationFrame(animation);
        }
    }
    requestAnimationFrame(animation);
}

function cubicBezier(p0: number, p1: number, p2: number, p3: number) {
    return function (t: number) {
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
    animateOpacity(page as HTMLElement, 1200, myCubicBezier);
}

// =====================================================================
//  FUNCIONALIDADE: EXIBIÇÃO/OCULTAÇÃO DO BOTÃO "IR PARA O TOPO"
// =====================================================================
window.addEventListener("scroll", function () {
    const scrollTopButton = document.getElementById("scrollTopButton") as HTMLButtonElement;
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
    .getElementById("scrollTopButton")!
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

const appElement = document.getElementById('app');
if (appElement) {
    appElement.style.display = 'block';
}