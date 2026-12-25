import { useEffect, useState } from "react";
import { Navigate, Outlet } from "react-router-dom";
import { api } from "../api/client";
import { getStudentId } from "../state/session";

export function RequireStudent({ needDiagnostic = false }: { needDiagnostic?: boolean }) {
  const id = getStudentId();
  const [ready, setReady] = useState(!needDiagnostic);
  const [redirect, setRedirect] = useState<string | null>(id ? null : "/comecar");

  useEffect(() => {
    if (!id || !needDiagnostic) return;
    api
      .getStudent(id)
      .then((data) => {
        if (!data.student.diagnosticCompleted) setRedirect("/diagnostico");
        setReady(true);
      })
      .catch(() => setRedirect("/comecar"));
  }, [id, needDiagnostic]);

  if (redirect) return <Navigate to={redirect} replace />;
  if (!ready) return <p className="page">Retomando sua jornada...</p>;
  return <Outlet />;
}
