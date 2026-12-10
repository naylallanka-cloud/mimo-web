const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.replace(/\D/g, "");
const whatsappUrl = whatsappNumber
  ? "https://wa.me/" +
    whatsappNumber +
    "?text=" +
    encodeURIComponent("Hola, Mimo. Quiero consultar por la colección de invierno.")
  : null;
const contactHref = whatsappUrl ?? "#contacto";

const categories = [
  {
    number: "01",
    title: "Para grandes",
    description: "Abrigo y comodidad para acompañar todos los días.",
    image:
      "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=1000&q=85",
    imageAlt: "Inspiración de indumentaria de invierno para adultos"
  },
  {
    number: "02",
    title: "Para peques",
    description: "Prendas pensadas para jugar, salir y estar cómodos.",
    image:
      "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?auto=format&fit=crop&w=1000&q=85",
    imageAlt: "Inspiración de indumentaria infantil"
  },
  {
    number: "03",
    title: "Abrigos y tejidos",
    description: "Capas, texturas y básicos para los días fríos.",
    image:
      "https://images.unsplash.com/photo-1544441893-675973e31985?auto=format&fit=crop&w=1000&q=85",
    imageAlt: "Prendas y tejidos de una colección de ropa"
  }
];

export default function Home() {
  return (
    <main>
      <div className="announcement">
        <p>Una temporada para estar cómodos, abrigados y juntos.</p>
      </div>

      <header className="site-header">
        <a className="wordmark" href="#inicio" aria-label="Mimo, inicio">
          mimo<span>.</span>
        </a>

        <nav className="desktop-nav" aria-label="Navegación principal">
          <a href="#coleccion">Colección</a>
          <a href="#categorias">Categorías</a>
          <a href="#nosotros">Mimo</a>
          <a href="#contacto">Contacto</a>
        </nav>

        <a
          className="header-link"
          href={contactHref}
          target={whatsappNumber ? "_blank" : undefined}
          rel={whatsappNumber ? "noreferrer" : undefined}
        >
          Consultar <span aria-hidden="true">↗</span>
        </a>
      </header>

      <section className="hero" id="inicio">
        <div className="hero-copy">
          <p className="eyebrow"><span className="eyebrow-dot" /> ROPA DE INVIERNO · GRANDES Y PEQUES</p>
          <h1>El invierno<br />se siente mejor<br /><em>con mimo.</em></h1>
          <p className="hero-description">
            Prendas para los días fríos, para compartir momentos y sentirse a gusto
            en cada etapa.
          </p>
          <div className="hero-actions">
            <a className="button button-dark" href="#categorias">
              Explorar categorías <span aria-hidden="true">↗</span>
            </a>
            <a className="text-link" href="#nosotros">Conocé Mimo</a>
          </div>
          <div className="hero-note">
            <span className="hero-note-line" />
            Una forma simple de elegir qué ponerse.
          </div>
        </div>

        <div className="hero-visual">
          <div
            className="hero-photo"
            role="img"
            aria-label="Fotografía editorial de inspiración para una colección de ropa"
          />
          <div className="photo-stamp">
            <span>mimo</span>
            <small>para cada día</small>
          </div>
          <div className="hero-index">01 — NUEVA TEMPORADA</div>
        </div>
      </section>

      <section className="promise-strip" id="coleccion" aria-label="Sobre la colección">
        <p>ROPA PARA GRANDES Y PEQUES</p>
        <span aria-hidden="true">✳</span>
        <p>ESENCIA DE INVIERNO</p>
        <span aria-hidden="true">✳</span>
        <p>COMODIDAD PARA CADA DÍA</p>
      </section>

      <section className="categories section-shell" id="categorias">
        <div className="section-heading">
          <div>
            <p className="eyebrow">ENCONTRÁ TU ESENCIAL</p>
            <h2>Un mimo para<br /><em>cada momento.</em></h2>
          </div>
          <p className="section-intro">
            Estamos preparando una selección para grandes y peques. Estas son las
            categorías que van a guiar la colección.
          </p>
        </div>

        <div className="category-grid">
          {categories.map((category) => (
            <a className="category-card" href="#contacto" key={category.number}>
              <div
                className="category-image"
                role="img"
                aria-label={category.imageAlt}
                style={{ backgroundImage: "url('" + category.image + "')" }}
              >
                <span className="category-number">{category.number}</span>
                <span className="category-arrow" aria-hidden="true">↗</span>
              </div>
              <div className="category-info">
                <div>
                  <h3>{category.title}</h3>
                  <p>{category.description}</p>
                </div>
                <span className="category-cta">Próximamente</span>
              </div>
            </a>
          ))}
        </div>
      </section>

      <section className="story-section" id="nosotros">
        <div className="story-mark" aria-hidden="true">m.</div>
        <div className="story-copy">
          <p className="eyebrow">UN POCO DE MIMO</p>
          <h2>Lo importante es<br />sentirse <em>bien.</em></h2>
          <p>
            Mimo es una tienda de ropa de invierno para grandes y peques. Estamos
            dando forma a una propuesta cercana, práctica y fácil de elegir.
            Queremos que encuentres prendas para acompañar tus días, sin complicarte.
          </p>
          <a className="text-link" href="#contacto">Hablemos de Mimo <span aria-hidden="true">↗</span></a>
        </div>
        <div className="story-detail" aria-hidden="true">
          <span className="detail-circle" />
          <span className="detail-caption">calidez<br />en lo simple</span>
        </div>
      </section>

      <section className="contact-section" id="contacto">
        <div className="contact-content">
          <p className="eyebrow">ESTAMOS PREPARANDO ALGO LINDO</p>
          <h2>La próxima capa<br />de tu invierno <em>empieza acá.</em></h2>
          <p>
            Muy pronto vas a poder conocer las prendas, consultar talles y
            descubrir la colección de Mimo.
          </p>
          <a
            className="button button-light"
            href={whatsappUrl ?? "#inicio"}
            target={whatsappNumber ? "_blank" : undefined}
            rel={whatsappNumber ? "noreferrer" : undefined}
          >
            {whatsappNumber ? "Escribinos por WhatsApp" : "Volver al inicio"}
            <span aria-hidden="true">↗</span>
          </a>
          {!whatsappNumber && (
            <small className="setup-note">
              El contacto directo se activará cuando configuremos el WhatsApp de la tienda.
            </small>
          )}
        </div>
        <div className="contact-orbit" aria-hidden="true">
          <span>mimo</span>
          <i>✳</i>
        </div>
      </section>

      <footer className="site-footer">
        <a className="wordmark footer-wordmark" href="#inicio">mimo<span>.</span></a>
        <p>Ropa de invierno para grandes y peques.</p>
        <a href="#inicio" className="back-top">Volver arriba ↑</a>
        <small>© {new Date().getFullYear()} Mimo. Todos los derechos reservados.</small>
      </footer>
    </main>
  );
}