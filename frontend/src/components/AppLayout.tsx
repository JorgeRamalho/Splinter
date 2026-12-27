import { useEffect, useState } from "react";
import { NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import { Brand } from "./Brand";
import { clearStudentId } from "../state/session";

const links = [
  { to: "/app", label: "Painel", end: true },
  { to: "/app/plano", label: "Plano" },
  { to: "/app/sessao", label: "Sessão" },
  { to: "/app/evolucao", label: "Evolução" },
  { to: "/app/mentor", label: "Mentor" },
  { to: "/app/consultoria", label: "Consultoria" },
];

export function AppLayout() {
  const navigate = useNavigate();
  const location = useLocation();
  const [navOpen, setNavOpen] = useState(false);

  useEffect(() => {
    setNavOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!navOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setNavOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [navOpen]);

  return (
    <div className="app-shell">
      <header className="app-mobile-bar">
        <Brand />
        <button
          type="button"
          className="btn btn-ghost nav-toggle"
          aria-expanded={navOpen}
          aria-controls="app-sidebar"
          onClick={() => setNavOpen((open) => !open)}
        >
          {navOpen ? "Fechar" : "Menu"}
        </button>
      </header>
      {navOpen ? (
        <button
          type="button"
          className="sidebar-backdrop"
          aria-label="Fechar menu de navegação"
          onClick={() => setNavOpen(false)}
        />
      ) : null}
      <aside id="app-sidebar" className={`sidebar${navOpen ? " is-open" : ""}`}>
        <Brand />
        <nav aria-label="Área do estudante">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              className={({ isActive }) => (isActive ? "active" : "")}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>
        <button
          className="btn btn-ghost"
          type="button"
          onClick={() => {
            clearStudentId();
            navigate("/");
          }}
        >
          Encerrar jornada
        </button>
      </aside>
      <main className="app-main">
        <Outlet />
      </main>
    </div>
  );
}