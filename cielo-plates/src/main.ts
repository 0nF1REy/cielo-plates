import './style.css'
import typescriptLogo from './typescript.svg'
import viteLogo from '/vite.svg'
import { setupCounter } from './counter.ts'

document.querySelector<HTMLDivElement>('#app')!.innerHTML = `
  <div>
 <header>
      <div>
        <div class="logotipo-container">
          <a href="./">
            <img
              src="./assets/images/cielo-plates-logotipo-02.png"
              alt="Cielo Plates | logotipo"
          /></a>
          <a href="./">
            <img
              src="./assets/images/cielo-plates-logotipo-01.png"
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
                    src="./assets/images/gnocchi-sorrentina.jpg"
                    alt="gnocchi sorrentina"
                    id="01"
                  />
                  <div class="image-overlay">
                    <h3 class="recipe-name">Gnocchi alla Sorrentina</h3>
                    <div class="author-info">
                      <img
                        src="./assets/images/alan-ryan.jpg"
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
                    src="./assets/images/brownies.jpg"
                    alt="brownies"
                    id="02"
                  />
                  <div class="image-overlay">
                    <h3 class="recipe-name">Brownies</h3>
                    <div class="author-info">
                      <img
                        src="./assets/images/alan-ryan.jpg"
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
                  <img src="./assets/images/tiramisu.jpg" alt="tiramisu" id="
                  id="03" />
                  <div class="image-overlay">
                    <h3 class="recipe-name">Tiramisu</h3>
                    <div class="author-info">
                      <img
                        src="./assets/images/alan-ryan.jpg"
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
                    src="./assets/images/spaghetti-all-amatriciana.jpg"
                    alt="spaghetti all amatriciana"
                    id="04"
                  />
                  <div class="image-overlay">
                    <h3 class="recipe-name">Spaghetti all' Amatriciana</h3>
                    <div class="author-info">
                      <img
                        src="./assets/images/alan-ryan.jpg"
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
                  src="./assets/images/torta-soffice-al-limone.jpg"
                  alt="torta soffice al limone"
                  id="05"
                />
                <div class="image-overlay">
                  <h3 class="recipe-name">Torta Soffice al Limone</h3>
                  <div class="author-info">
                    <img
                      src="./assets/images/alan-ryan.jpg"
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
                  src="./assets/images/filetto-di-salmone-in-padella.jpg"
                  alt="filetto di salmone in padella"
                  id="06"
                />
                <div class="image-overlay">
                  <h3 class="recipe-name">Filetto di Salmone in Padella</h3>
                  <div class="author-info">
                    <img
                      src="./assets/images/alan-ryan.jpg"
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

setupCounter(document.querySelector<HTMLButtonElement>('#counter')!)
