import { Link } from "react-router-dom";
import { Brand } from "../components/Brand";

const roles = [
  {
    title: "Professor particular",
    text: "Explica o conceito, mostra o exemplo e só então propõe a prática.",
  },
  {
    title: "Orientador pedagógico",
    text: "Lê o diagnóstico, organiza o plano e aponta a dificuldade com precisão.",
  },
  {
    title: "Consultor acadêmico",
    text: "Ajuda a organizar a rotina, a reta de preparação e as decisões de estudo.",
  },
];

const tracks = ["Programação", "ENEM", "Graduação", "Inglês", "Matemática"];

export function LandingPage() {
  return (
    <div className="landing">
      <header className="landing-nav">
        <Brand />
        <Link className="btn btn-gold" to="/comecar">
          Começar jornada
        </Link>
      </header>
      <section className="hero">
        <p className="chip">Mentor acadêmico inteligente</p>
        <h1>Um mentor que acompanha a sua jornada, não apenas um curso.</h1>
        <p>
          O Splinter diagnostica seu ponto de partida, constrói o plano, ensina o conceito, corrige a
          prática e acompanha sua evolução em programação, ENEM, graduação, inglês ou matemática.
        </p>
        <div className="hero-actions">
          <Link className="btn btn-gold" to="/comecar">
            Começar agora
          </Link>
          <a className="btn btn-ghost" href="#como-funciona">
            Ver como funciona
          </a>
        </div>
      </section>
      <section className="section" id="como-funciona">
        <div className="grid-3">
          {roles.map((role) => (
            <article className="card" key={role.title}>
              <h2>{role.title}</h2>
              <p className="muted">{role.text}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="section">
        <h2>Trilhas acompanhadas</h2>
        <div className="row">
          {tracks.map((track) => (
            <span className="chip" key={track}>
              {track}
            </span>
          ))}
        </div>
      </section>
    </div>
  );
}
