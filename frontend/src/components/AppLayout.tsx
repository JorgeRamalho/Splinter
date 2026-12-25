import { NavLink, Outlet, useNavigate } from "react-router-dom";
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

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <Brand />
        <nav aria-label="Área do estudante">
          {links.map((link) => (
            <NavLink key={link.to} to={link.to} end={link.end} className={({ isActive }) => (isActive ? "active" : "")}>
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
      <main>
        <Outlet />
      </main>
    </div>
  );
}
