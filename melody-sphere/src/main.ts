// CSS !!!
import "./style.css";

// BOOTSTRAP !!!
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.min.js";
import "bootstrap-icons/font/bootstrap-icons.min.css";

// FONTAWESOME !!!
import "./assets/icons/fontawesome/css/all.min.css";

// IMAGENM !!!
import logo_icone from "./assets/images/logo-icone.png";

// =====================================================================
// =========================== CONTEÚDO ================================
// ====================================================================
document.querySelector<HTMLDivElement>("#app")!.innerHTML = `
  <div>
    <!-- ===== CONTEÚDO ===== -->
    <header>
      <!-- Menu Superior -->
      <nav class="navbar navbar-expand-lg" id="menu-superior">
        <div class="container p-0">
          <div class="d-flex w-100 p-0">
            <a class="navbar-brand" href="#">
              <img id="logo-icone"
               src="${logo_icone}"
               alt="Logo Icone" 
               />
            </a>
            <a class="navbar-brand" href="#" id="logo-nome">
              Melody Sphere
            </a>
            <button class="navbar-toggler" type="button" data-bs-toggle="collapse" 
              data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" 
              aria-expanded="false" aria-label="Toggle navigation">
              <span class="navbar-toggler-icon"></span>
            </button>
            <div class="collapse navbar-collapse d-flex justify-content-around m-0 p-0" 
              id="navbarSupportedContent">
              <form class="d-flex w-50" role="search">
                <input class="form-control" type="search" 
                  placeholder="Procurar por artista ou banda..." aria-label="Search" />
                <button class="btn btn-outline-success" type="submit" id="search">
                  <i class="fa-solid fa-magnifying-glass"></i>
                </button>
              </form>
              <button class="btn btn-tertiary rounded-pill">
                <i class="bi bi-person-circle"></i>
              </button>
            </div>
          </div>
        </div>
      </nav>

      <!-- Menu Inferior -->
      <nav class="navbar navbar-expand-lg" id="menu-inferior">
        <div class="container">
          <div class="collapse navbar-collapse" id="navbarSupportedContent">
            <ul class="navbar-nav me-auto mb-2 mb-lg-0">
             <li class="nav-item"><b>|</b></li>
             <li class="nav-item"><a class="nav-link" href="#">Joan Jett</a></li>
             <li class="nav-item"><a class="nav-link" href="#">Lee Aaron</a></li>
             <li class="nav-item"><a class="nav-link" href="#">Nena</a></li>
             <li class="nav-item"><a class="nav-link" href="#">Nina Hagen</a></li>
             <li class="nav-item"><a class="nav-link" href="#">Rita Lee</a></li>
             <li class="nav-item"><a class="nav-link" href="#">Suzi Quatro</a></li>
             <li class="nav-item"><b>|</b></li>
            </ul>
          </div>
        </div>
      </nav>
    </header>
  </div>
`;

// =====================================================================
// =========================== SCRIPT ==================================
// =====================================================================

// !!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!

// ---------------------------------------------------------------------
//  LAZY LOADING
// ---------------------------------------------------------------------
const lazyLoadImages = () => {
  const images = document.querySelectorAll<HTMLImageElement>(
    'img:not([loading="lazy"])'
  );
  images.forEach((img) => {
    img.dataset.src = img.src;
    img.src = "";
    img.classList.add("lazy-load");
  });

  const lazyImages =
    document.querySelectorAll<HTMLImageElement>("img.lazy-load");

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
