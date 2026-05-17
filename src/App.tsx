import { BrowserRouter as Router, Route, Routes, useLocation } from "react-router-dom";
import Briefing from "@/pages/Briefing";
import Evidence from "@/pages/Evidence";
import Home from "@/pages/Home";
import Result from "@/pages/Result";

export default function App() {
  return (
    <Router>
      <AppRoutes />
    </Router>
  );
}

function AppRoutes() {
  const location = useLocation();

  return (
    <Routes location={location} key={location.pathname}>
      <Route path="/" element={<Home />} />
      <Route path="/briefing" element={<Briefing />} />
      <Route path="/evidence" element={<Evidence />} />
      <Route path="/result" element={<Result />} />
    </Routes>
  );
}
