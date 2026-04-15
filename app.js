const posts = [
  {
    category: "Ensayo",
    title: "La inteligencia artificial no piensa como nosotros, pero ya organiza nuestro mundo",
    excerpt:
      "Una mirada filosófica sobre cómo los sistemas automatizados influyen en la verdad, el trabajo y la decisión pública.",
    readTime: "6 min",
  },
  {
    category: "Futuro global",
    title: "Quien controla los modelos controla la forma en que imaginamos el futuro",
    excerpt:
      "Datos, infraestructura y poder se cruzan para definir qué voces aparecen y cuáles quedan fuera del relato global.",
    readTime: "8 min",
  },
  {
    category: "Reflexión",
    title: "La relación entre humanos y máquinas ya es afectiva, política y moral",
    excerpt:
      "Pensar en IA también es pensar en confianza, dependencia, intimidad y responsabilidad compartida.",
    readTime: "5 min",
  },
];

const defaultComments = [
  {
    author: "Lectora",
    text: "Me interesa que este proyecto trate la IA como una pregunta ética, no solo técnica.",
  },
  {
    author: "Invitado",
    text: "Podría abrir un debate fuerte sobre quién diseña los modelos y con qué valores.",
  },
];

const state = {
  comments: loadComments(),
  user: null,
};

function loadComments() {
  const saved = localStorage.getItem("filosoia-comments");

  if (!saved) {
    return [...defaultComments];
  }

  try {
    const parsed = JSON.parse(saved);
    return Array.isArray(parsed) && parsed.length ? parsed : [...defaultComments];
  } catch {
    return [...defaultComments];
  }
}

function persistComments() {
  localStorage.setItem("filosoia-comments", JSON.stringify(state.comments));
}

function signInWithGoogle() {
  alert(
    "El botón de Google está listo visualmente. El siguiente paso es conectar Firebase Auth con tu proyecto para que el login sea real."
  );
}

function signOutLocal() {
  state.user = null;
  render();
}

function addComment(text) {
  state.comments.unshift({
    author: state.user?.name || "Lector local",
    text,
  });

  persistComments();
  render();
}

function renderPost(post) {
  return `
    <article class="post-card">
      <div class="post-meta">
        <span>${post.category}</span>
        <span>${post.readTime}</span>
      </div>
      <h3>${post.title}</h3>
      <p>${post.excerpt}</p>
      <a href="#comentarios">Comentar lectura</a>
    </article>
  `;
}

function renderComment(comment) {
  return `
    <article class="comment-card">
      <strong>${comment.author}</strong>
      <p>${comment.text}</p>
    </article>
  `;
}

function render() {
  const root = document.querySelector("#root");

  root.innerHTML = `
    <div class="page-shell">
      <header class="hero">
        <nav class="topbar">
          <a class="brand" href="#inicio">FilosoIA</a>
          <div class="nav-links">
            <a href="#posts">Posts</a>
            <a href="#comentarios">Comentarios</a>
          </div>
        </nav>

        <section class="hero-panel" id="inicio">
          <div class="hero-copy">
            <p class="eyebrow">Filosofía de la inteligencia artificial</p>
            <h1>Un lugar para pensar la IA y su futuro global.</h1>
            <p class="hero-text">
              FilosoIA es una portada simple y editorial para leer, debatir y cuestionar
              el papel de la inteligencia artificial en la cultura, la política y la vida cotidiana.
            </p>
            <div class="hero-actions">
              <a class="primary-action" href="#posts">Ver los tres posts</a>
              <a class="secondary-action" href="#comentarios">Abrir debate</a>
            </div>
          </div>

          <aside class="hero-aside">
            <span class="aside-label">Idea central</span>
            <p>
              La IA no solo automatiza tareas: también modifica la forma en que imaginamos
              la verdad, la autonomía y la convivencia humana.
            </p>
          </aside>
        </section>
      </header>

      <main>
        <section class="section" id="posts">
          <div class="section-heading">
            <p class="eyebrow">Portada</p>
            <h2>Tres entradas para abrir la conversación.</h2>
          </div>
          <div class="posts-grid">
            ${posts.map(renderPost).join("")}
          </div>
        </section>

        <section class="section manifesto">
          <div class="section-heading">
            <p class="eyebrow">Manifiesto</p>
            <h2>La pregunta no es solo qué puede hacer la IA, sino qué mundo legitima.</h2>
          </div>
          <p class="manifesto-text">
            Este proyecto nace para pensar la inteligencia artificial como un fenómeno
            filosófico y global. No buscamos una estética recargada, sino una portada clara
            que invite a leer, discutir y dejar comentarios desde una cuenta de Google.
          </p>
        </section>

        <section class="section comments-section" id="comentarios">
          <div class="section-heading">
            <p class="eyebrow">Comentarios</p>
            <h2>Debate abierto para lectores.</h2>
          </div>

          <div class="auth-box">
            <div>
              <strong>${
                state.user ? `Sesión activa: ${state.user.name}` : "Acceso con Google preparado"
              }</strong>
              <p>
                ${
                  state.user
                    ? "Ya puedes comentar con esta sesión."
                    : "La interfaz está lista para integrar Google Login con Firebase."
                }
              </p>
            </div>
            <div class="auth-actions">
              <button id="googleLoginButton" class="primary-action" type="button">
                ${state.user ? "Conectado con Google" : "Entrar con Google"}
              </button>
              ${
                state.user
                  ? '<button id="signOutButton" class="secondary-action" type="button">Cerrar sesión</button>'
                  : ""
              }
            </div>
          </div>

          <form class="comment-form" id="commentForm">
            <label for="commentText">Escribe un comentario</label>
            <textarea
              id="commentText"
              rows="4"
              placeholder="Ejemplo: la IA debería pensarse como infraestructura política, no solo como software."
              required
            ></textarea>
            <button class="primary-action" type="submit">Publicar comentario</button>
          </form>

          <div class="comments-list">
            ${state.comments.map(renderComment).join("")}
          </div>
        </section>
      </main>
    </div>
  `;

  const commentForm = document.querySelector("#commentForm");
  const googleLoginButton = document.querySelector("#googleLoginButton");
  const signOutButton = document.querySelector("#signOutButton");

  googleLoginButton.addEventListener("click", signInWithGoogle);

  if (signOutButton) {
    signOutButton.addEventListener("click", signOutLocal);
  }

  commentForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const textarea = document.querySelector("#commentText");
    const value = textarea.value.trim();

    if (!value) {
      return;
    }

    addComment(value);
    textarea.value = "";
  });
}

render();
