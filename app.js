const app = document.querySelector("#root");

function render() {
  app.innerHTML = `
    <div class="noise"></div>
    <header class="site-header">
      <a class="brand" href="#inicio">
        <span class="brand-mark"></span>
        <span>MetaClub Manager</span>
      </a>
      <nav class="site-nav">
        <a href="#problema">Problema</a>
        <a href="#producto">Producto</a>
        <a href="#economia">Economía</a>
        <a href="#lista">Lista de espera</a>
      </nav>
    </header>

    <main>
      <section class="hero" id="inicio">
        <div class="hero-copy">
          <p class="eyebrow">Web3 Football Management Simulator</p>
          <h1>Gestiona tu club, escala divisiones y compite por recompensas reales.</h1>
          <p class="hero-text">
            MetaClub Manager combina la profundidad de un simulador de gestión futbolística
            con una economía Web3 diseñada para evitar inflación, bots y modelos insostenibles.
          </p>
          <div class="hero-actions">
            <a class="button button-primary" href="#lista">Quiero acceso temprano</a>
            <a class="button button-secondary" href="#producto">Ver cómo funciona</a>
          </div>
          <ul class="hero-points">
            <li>Comienzas gratis en ligas amateur.</li>
            <li>Construyes infraestructura, tácticas y finanzas.</li>
            <li>Asciendes hacia ligas profesionales con progresión real.</li>
          </ul>
        </div>

        <aside class="hero-panel">
          <div class="panel-score">
            <div>
              <span class="panel-label">Club</span>
              <strong>MetaClub Athletic</strong>
            </div>
            <span class="tier-badge">Liga Amateur</span>
          </div>

          <div class="stat-grid">
            <article>
              <span class="panel-label">Fanbase</span>
              <strong>128K</strong>
              <p>crecimiento orgánico por rendimiento y mercado</p>
            </article>
            <article>
              <span class="panel-label">Tesorería</span>
              <strong>$MCM 2.4M</strong>
              <p>economía operativa con sinks y circulación controlada</p>
            </article>
            <article>
              <span class="panel-label">Mercado</span>
              <strong>1-de-1 + NPCs</strong>
              <p>liquidez constante con activos únicos y jugadores generados</p>
            </article>
            <article>
              <span class="panel-label">Motor</span>
              <strong>Texto + estrategia</strong>
              <p>menos costo visual, más profundidad matemática</p>
            </article>
          </div>

          <div class="market-card">
            <div class="market-card-header">
              <p>Mercado de fichajes</p>
              <span>La casa cobra comisión</span>
            </div>
            <div class="market-list">
              <div>
                <strong>Estrella Parodia 1-de-1</strong>
                <span>Activo premium de colección</span>
              </div>
              <div>
                <strong>NPC Forward #20418</strong>
                <span>Liquidez permanente para escalar usuarios</span>
              </div>
              <div>
                <strong>Academia + scouting</strong>
                <span>Progresión basada en gestión, no solo gasto</span>
              </div>
            </div>
          </div>
        </aside>
      </section>

      <section class="section problem-section" id="problema">
        <div class="section-heading">
          <p class="eyebrow">El Problema</p>
          <h2>El mercado actual deja un vacío entre diversión, propiedad y sostenibilidad.</h2>
        </div>
        <div class="problem-grid">
          <article>
            <span>01</span>
            <h3>Play-to-Earn frágil</h3>
            <p>Muchos juegos Web3 colapsan por inflación, bots y economías que no soportan el crecimiento.</p>
          </article>
          <article>
            <span>02</span>
            <h3>Monopolios cerrados</h3>
            <p>Los usuarios gastan en ecosistemas tradicionales sin poseer activos reales ni monetizar su habilidad.</p>
          </article>
          <article>
            <span>03</span>
            <h3>Costes de entrada absurdos</h3>
            <p>El desarrollo 3D eleva demasiado el presupuesto antes de validar mercado y demanda real.</p>
          </article>
        </div>
      </section>

      <section class="section section-accent" id="producto">
        <div class="section-heading section-heading-wide">
          <div>
            <p class="eyebrow">La Solución</p>
            <h2>Un juego que prioriza estadísticas, táctica y estrategia económica.</h2>
          </div>
          <p>
            Al eliminar el motor 3D, MetaClub Manager reduce tiempos de desarrollo y concentra la experiencia
            en el algoritmo competitivo, el coleccionismo y la toma de decisiones.
          </p>
        </div>

        <div class="solution-layout">
          <div class="feature-stack">
            <article>
              <h3>Progresión real</h3>
              <p>El jugador arranca gratis, administra su club y asciende desde ligas amateur hasta grandes competiciones.</p>
            </article>
            <article>
              <h3>Gestión profunda</h3>
              <p>Infraestructura, tácticas, finanzas y scouting se convierten en el núcleo de la experiencia.</p>
            </article>
            <article>
              <h3>Diseño escalable</h3>
              <p>La experiencia basada en texto y menús permite iterar rápido y validar mercado con mucha más eficiencia.</p>
            </article>
          </div>

          <div class="timeline-card">
            <p class="eyebrow">Loop del jugador</p>
            <ol class="timeline">
              <li>Abres tu club y eliges una identidad competitiva.</li>
              <li>Desarrollas plantilla, táctica e infraestructura.</li>
              <li>Participas en mercado, torneos y progresión por divisiones.</li>
              <li>Compites por recompensas y activos con valor real.</li>
            </ol>
          </div>
        </div>
      </section>

      <section class="section" id="economia">
        <div class="section-heading">
          <p class="eyebrow">Economía y Activos</p>
          <h2>Un ecosistema construido para coleccionar, transar y mantener liquidez.</h2>
        </div>

        <div class="economy-grid">
          <article class="economy-card">
            <h3>Mercado de fichajes</h3>
            <p>El corazón del juego. MetaClub Manager opera como la casa y captura una pequeña comisión por cada transacción.</p>
          </article>
          <article class="economy-card">
            <h3>Activos 1-de-1</h3>
            <p>Cartas únicas inspiradas en leyendas y arquetipos icónicos, concebidas como objetos premium dentro del juego.</p>
          </article>
          <article class="economy-card">
            <h3>Jugadores NPC generados</h3>
            <p>El sistema produce futbolistas con nombres y estadísticas aleatorias para asegurar oferta permanente.</p>
          </article>
          <article class="economy-card">
            <h3>Modelo Web2.5</h3>
            <p>La lógica económica busca equilibrio entre accesibilidad, sostenibilidad y protección frente a bots.</p>
          </article>
        </div>
      </section>

      <section class="section audience-section">
        <div class="section-heading section-heading-wide">
          <div>
            <p class="eyebrow">Por Qué Puede Funcionar</p>
            <h2>La propuesta une tres audiencias en un solo producto.</h2>
          </div>
          <p>
            Fans del fútbol, jugadores de management y usuarios cripto encuentran un mismo loop:
            competir, optimizar, coleccionar y capitalizar decisiones inteligentes.
          </p>
        </div>
        <div class="audience-grid">
          <article>
            <h3>Football fans</h3>
            <p>Viven la progresión de club, la táctica y el mercado como una obsesión diaria.</p>
          </article>
          <article>
            <h3>Strategy players</h3>
            <p>Encuentran un sistema donde los números, la lectura del juego y la gestión mandan.</p>
          </article>
          <article>
            <h3>Web3 tycoons</h3>
            <p>Participan en una economía basada en activos, rareza, liquidez y recompensas.</p>
          </article>
        </div>
      </section>

      <section class="section waitlist-section" id="lista">
        <div class="waitlist-card">
          <div>
            <p class="eyebrow">Acceso Temprano</p>
            <h2>Únete a la lista de espera para seguir el desarrollo de MetaClub Manager.</h2>
            <p>Deja tu correo para recibir novedades del producto, avances del simulador y próximos hitos del proyecto.</p>
          </div>

          <form class="waitlist-form" id="waitlistForm">
            <label class="sr-only" for="emailInput">Correo electrónico</label>
            <input id="emailInput" name="email" type="email" placeholder="tu@correo.com" autocomplete="email" required />
            <button class="button button-primary" type="submit">Reservar mi lugar</button>
          </form>
          <p class="form-feedback" id="formFeedback" aria-live="polite"></p>
        </div>
      </section>
    </main>
  `;

  const waitlistForm = document.querySelector("#waitlistForm");
  const emailInput = document.querySelector("#emailInput");
  const formFeedback = document.querySelector("#formFeedback");
  const savedEmail = window.localStorage.getItem("metaclub-waitlist-email");

  if (savedEmail) {
    emailInput.value = savedEmail;
    formFeedback.textContent = "Tu correo ya quedó guardado localmente en esta demo.";
  }

  waitlistForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const email = emailInput.value.trim();

    if (!email || !emailInput.checkValidity()) {
      formFeedback.textContent = "Introduce un correo válido para reservar tu lugar.";
      formFeedback.classList.add("is-error");
      return;
    }

    window.localStorage.setItem("metaclub-waitlist-email", email);
    formFeedback.textContent = "Listo. Guardamos tu interés en esta demo local de MetaClub Manager.";
    formFeedback.classList.remove("is-error");
    waitlistForm.reset();
  });
}

render();
