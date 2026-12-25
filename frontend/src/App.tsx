import { Navigate, Route, Routes } from "react-router-dom";
import { AppLayout } from "./components/AppLayout";
import { RequireStudent } from "./components/RequireStudent";
import { ConsultPage } from "./pages/ConsultPage";
import { DashboardPage } from "./pages/DashboardPage";
import { DiagnosticPage } from "./pages/DiagnosticPage";
import { LandingPage } from "./pages/LandingPage";
import { MentorPage } from "./pages/MentorPage";
import { OnboardingPage } from "./pages/OnboardingPage";
import { PlanPage } from "./pages/PlanPage";
import { ProgressPage } from "./pages/ProgressPage";
import { SessionPage } from "./pages/SessionPage";

export function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/comecar" element={<OnboardingPage />} />
      <Route element={<RequireStudent />}>
        <Route path="/diagnostico" element={<DiagnosticPage />} />
      </Route>
      <Route element={<RequireStudent needDiagnostic />}>
        <Route path="/app" element={<AppLayout />}>
          <Route index element={<DashboardPage />} />
          <Route path="plano" element={<PlanPage />} />
          <Route path="sessao" element={<SessionPage />} />
          <Route path="evolucao" element={<ProgressPage />} />
          <Route path="mentor" element={<MentorPage />} />
          <Route path="consultoria" element={<ConsultPage />} />
        </Route>
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
