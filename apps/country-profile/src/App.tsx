import {
  createBrowserRouter,
  Navigate,
  RouterProvider,
} from "react-router-dom";
import { AppShell } from "./components/AppShell";
import { CountryProfilePage } from "./pages/CountryProfilePage";
import { ResearchPage } from "./research/ResearchPage";
import { VdemPage } from "./vdem/VdemPage";
import { CapexPage } from "./capex/CapexPage";
import { ReportPage } from "./report/ReportPage";

const router = createBrowserRouter([
  // Not linked from the shell on purpose: reachable only by URL.
  { path: "/research", element: <ResearchPage /> },
  { path: "/vdem", element: <VdemPage /> },
  {
    element: <AppShell />,
    children: [
      { path: "/", element: <Navigate to="/country/NPL" replace /> },
      { path: "/country", element: <CountryProfilePage /> },
      { path: "/country/:iso", element: <CountryProfilePage /> },
      { path: "/capital-expenditure", element: <CapexPage /> }, // Nepal fork
      { path: "/report", element: <ReportPage /> }, // Nepal fork
      { path: "*", element: <Navigate to="/country/NPL" replace /> },
    ],
  },
], { basename: import.meta.env.BASE_URL.replace(/\/$/, "") || "/" });

export function App() {
  return <RouterProvider router={router} />;
}
