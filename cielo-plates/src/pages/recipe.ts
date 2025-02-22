import '../style.css'
// import typescriptLogo from './typescript.svg'
// import viteLogo from '/vite.svg'
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.min.js';
import 'bootstrap-icons/font/bootstrap-icons.min.css';
import '../assets/icons/fontawesome/css/all.min.css';
import cieloLogo02 from '../assets/images/cielo-plates-logotipo-02.png';
import cieloLogo01 from '../assets/images/cielo-plates-logotipo-01.png';
import spaghetti from '../assets/images/spaghetti-all-amatriciana.jpg';
import gnocchi from '../assets/images/gnocchi-sorrentina.jpg';
import brownies from '../assets/images/brownies.jpg';
import tiramisu from '../assets/images/tiramisu.jpg';
import tortaLimone from '../assets/images/torta-soffice-al-limone.jpg';
import salmone from '../assets/images/filetto-di-salmone-in-padella.jpg';
import alanRyan from '../assets/images/alan-ryan.jpg';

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
    <!-- ===== navigation ===== -->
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
    <main class="recipe-main">
      <article class="recipe-article">
        <section class="recipe-header">
          <h4 class="recipe-category">Massa</h4>
          <h1 class="recipe-title">Spaghetti all' Amatriciana</h1>
          <div class="recipe-details">
            <img
              src="./assets/images/spaghetti-all-amatriciana.jpg"
              alt="Spaghetti all' Amatriciana"
              class="recipe-image"
            />
            <div class="recipe-info">
              <div class="recipe-info-item">
                <i class="fas fa-fire-alt"></i>
                <span>721 kcal</span>
                <p>Calorias por porção</p>
              </div>
              <div class="recipe-info-item">
                <i class="fas fa-chart-bar"></i>
                <span>Fácil</span>
                <p>Dificuldade</p>
              </div>
              <div class="recipe-info-item">
                <i class="far fa-clock"></i>
                <span>10 min</span>
                <p>Tempo de preparação</p>
              </div>
              <div class="recipe-info-item">
                <i class="fas fa-hourglass-half"></i>
                <span>25 min</span>
                <p>Tempo de cozimento</p>
              </div>
              <div class="recipe-info-item">
                <i class="fas fa-users"></i>
                <span>4</span>
                <p>Porção</p>
              </div>
              <div class="recipe-info-item">
                <i class="fas fa-coins"></i>
                <span>Baixo</span>
                <p>Custo</p>
              </div>
            </div>
          </div>
        </section>

        <section class="recipe-description">
          <h2 class="section-title">Apresentação</h2>
          <p>
            Receita original da Amatriciana: um convite irresistível para todos
            os apaixonados pela culinária do Lácio! Aqui apresentamos a
            verdadeira receita do espaguete all'amatriciana codificada e
            certificada pelo Comune di Amatrice: espaguete, guanciale de
            Amatrice, tomates pelados e Pecorino Romano DOP. Diz-se que este
            famoso prato principal originário de Amatrice era a refeição
            principal dos pastores, mas originalmente não tinha tomate e era
            chamado de "gricia". O tomate foi adicionado posteriormente, quando
            foi importado das Américas, e o molho passou a chamar-se
            Amatriciana. É, portanto, normal que uma receita tão antiga e
            popular tenha se transformado ao longo do tempo, adquirindo as
            inúmeras variantes que ainda hoje são discutidas. O que propomos
            aqui é a versão mais difundida e conhecida, replicada e amada,
            preparada com ingredientes locais e de qualidade. Entre as variantes
            existentes, é muito popular a versão feita com bucatini, como
            alternativa ao espaguete. Descubra aqui todos os segredos para
            preparar este prato tradicional e não perca outras deliciosas
            receitas com guanciale e outras variantes da amatriciana, receita
            original: Espaguete à carbonara Massa com camarões e guanciale Massa
            alla zozzona Amatriciana de atum Risoto all'amatriciana Folhas
            clássicas amatriciana Espaguete com rancetto Espaguete all'assassina
          </p>
        </section>

        <section class="recipe-ingredients">
          <h2 class="section-title">Ingredientes</h2>
          <ul class="ingredients-list">
            <li><span>320 g</span> Espaguete</li>
            <li><span>400 g</span> Tomates pelados</li>
            <li><span>150 g</span> Guanciale (de Amatrice)</li>
            <li><span>75 g</span> Queijo pecorino romano (DOP, para ralar)</li>
            <li><span>50 g</span> Vinho branco</li>
            <li>Sal fino quanto baste</li>
            <li>Pimenta fresca 1</li>
          </ul>
        </section>

        <section class="recipe-preparation">
          <h2 class="section-title">Preparo</h2>
          <div class="preparation-step">
            <img
              src="./assets/images/etapas-01-02-03-spaghetti-all-amatriciana.avif"
              alt="Etapas 1,2 e 3"
              class="preparation-image"
            />
            <p>
              Para preparar o espaguete all'amatriciana, primeiro coloque água
              para ferver para cozinhar a massa e salgue quando estiver
              fervendo. Em seguida, dedique-se ao molho: pegue o guanciale,
              retire a pele
              <b>1</b> e corte-o em fatias de cerca de 1 cm de espessura; corte
              as fatias em tiras de cerca de meio cm <b>2</b>. Refogue em fogo
              baixo por 7-8 minutos em uma panela de ferro ou aço <b>3</b>. A
              gordura do guanciale deve ficar transparente e a carne crocante.
            </p>
          </div>
          <div class="preparation-step">
            <img
              src="./assets/images/etapas-04-05-06-spaghetti-all-amatriciana.avif"
              alt="Etapas 4,5 e 6"
              class="preparation-image"
            />
            <p>
              Misture frequentemente, tomando cuidado para não queimar. Quando a
              gordura tiver derretido, adicione o vinho branco <b>4</b>, aumente
              o fogo e deixe evaporar <b>5</b>. Transfira as tiras de guanciale
              para um prato e reserve. Rale o Pecorino Romano DOP <b>6</b>.
            </p>
          </div>
          <div class="preparation-step">
            <img
              src="./assets/images/etapas-07-08-09-spaghetti-all-amatriciana.avif"
              alt="Etapas 7,8 e 9"
              class="preparation-image"
            />
            <p>
              Na mesma panela com o fundo de cozimento do guanciale, coloque a
              pimenta inteira sem sementes <b>7</b> e adicione também os tomates
              pelados desfiados à mão <b>8</b>. Cozinhe o molho em fogo moderado
              por cerca de 10 minutos e ajuste o sal a gosto. Adicione o
              espaguete ao molho <b>9</b>, cozido al dente.
            </p>
          </div>
          <div class="preparation-step">
            <img
              src="./assets/images/etapas-10-11-12-spaghetti-all-amatriciana.avif"
              alt="Etapas 10,11 e 12"
              class="preparation-image"
            />
            <p>
              Retire a pimenta do molho, adicione as tiras de guanciale
              <b>10</b> e misture para amalgamar <b>11</b>. Escorra o espaguete
              e adicione à panela com o molho <b>12</b>.
            </p>
          </div>
          <div class="preparation-step">
            <img
              src="./assets/images/etapas-13-14-15-spaghetti-all-amatriciana.avif"
              alt="Etapas 13,14 e 15"
              class="preparation-image"
            />
            <p>
              Saltar rapidamente a massa para misturá-la bem ao molho
              <b>13</b> (se preferir a massa al dente, pode desligar o fogo,
              caso contrário, adicione um pouco de água de cozimento da massa
              para continuar cozinhando). Para finalizar, polvilhe com o
              Pecorino Romano DOP ralado <b>14</b>: seu espaguete
              all'Amatriciana está pronto para ser servido <b>15</b>!
            </p>
          </div>
        </section>

        <section class="recipe-tips">
          <h2 class="section-title">Conservação</h2>
          <p>
            Recomenda-se consumir o espaguete all'amatriciana imediatamente.
            Conserva-se no máximo 1 dia na geladeira.
          </p>
          <h2 class="section-title">Conselho</h2>
          <p>
            Para uma Amatriciana com “A” maiúsculo, o Pecorino Romano DOP
            servirá, mas o de Amatrice é ainda melhor.
          </p>
          <h2 class="section-title">Curiosidade</h2>
          <p>
            Você sabia que a “pasta alla gricia”, aquela com guanciale e
            Pecorino sem tomate, é a antecessora da Amatriciana? Na verdade, só
            no século XVIII o tomate foi adicionado à receita, depois que foi
            importado da América.
          </p>
        </section>

        <section class="related-recipes">
          <h2 class="section-title">Receitas relacionadas</h2>
          <div class="related-recipes-grid">
            <div class="related-recipe-item">
              <img
                src="./assets/images/espaguete-carbonara.webp"
                alt="Espaguete à Carbonara"
                class="related-recipe-image"
              />
              <h3 class="related-recipe-title">Espaguete à Carbonara</h3>
              <p class="related-recipe-description">
                A receita de espaguete à carbonara é típica de Roma, apreciada e
                replicada em todo o mundo! Descubra como fazer a carbonara...
              </p>
              <div class="related-recipe-info">
                <span class="related-recipe-difficulty">Fácil</span>
                <span class="related-recipe-time">25min</span>
                <span class="related-recipe-calories">Kcal 680</span>
                <a href="#" class="related-recipe-link">Ler ></a>
              </div>
            </div>
            <div class="related-recipe-item">
              <img
                src="./assets/images/massa-allo-scarpariello.avif"
                alt="Espaguete à Carbonara"
                class="related-recipe-image"
              />
              <h3 class="related-recipe-title">Massa allo scarpariello</h3>
              <p class="related-recipe-description">
                Um prato principal de origens campanas, fácil, rápido e saboroso
                com tomatinhos, manjericão fresco, Pecorino e Parmigiano.
                Descubra aqui...
              </p>
              <div class="related-recipe-info">
                <span class="related-recipe-difficulty">Muito fácil</span>
                <span class="related-recipe-time">20min</span>
                <span class="related-recipe-calories">Kcal 542</span>
                <a href="#" class="related-recipe-link">ler ></a>
              </div>
            </div>
            <div class="related-recipe-item">
              <img
                src="./assets/images/carbonara-alla-romana-cremosa.avif"
                alt="Espaguete à Carbonara"
                class="related-recipe-image"
              />
              <h3 class="related-recipe-title">
                Carbonara alla romana cremosa
              </h3>
              <p class="related-recipe-description">
                A carbonara alla romana cremosa e como realizá-la perfeitamente
                em casa graças aos conselhos do chef Luciano Monosilio, o rei
                da...
              </p>
              <div class="related-recipe-info">
                <span class="related-recipe-difficulty">Fácil</span>
                <span class="related-recipe-time">40min</span>
                <span class="related-recipe-calories">Kcal 756.7</span>
                <a href="#" class="related-recipe-link">ler ></a>
              </div>
            </div>
            <div class="related-recipe-item">
              <img
                src="./assets/images/risoto-all-amatriciana.webp"
                alt="Espaguete à Carbonara"
                class="related-recipe-image"
              />
              <h3 class="related-recipe-title">Risoto all' amatriciana</h3>
              <p class="related-recipe-description">
                O risoto all'amatriciana é uma variante do clássico prato do
                Lazio: um risoto muito saboroso temperado com molho de
                guanciale.
              </p>
              <div class="related-recipe-info">
                <span class="related-recipe-difficulty">Fácil</span>
                <span class="related-recipe-time">60min</span>
                <span class="related-recipe-calories">Kcal 498.5</span>
                <a href="#" class="related-recipe-link">ler ></a>
              </div>
            </div>
          </div>
        </section>
      </article>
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