import {
  HashRouter as Router,
  Route,
  Routes,
  Navigate,
} from "react-router-dom";

import DynamicBackground from 'components/ui/DynamicBackground';
import Auth from 'pages/Auth';
import Inicio from 'pages/Inicio';
import DashboardLayout from 'pages/dashboard/DashboardLayout';

function App() {
  return (
    <Router>
      <DynamicBackground />
      <Routes>
        <Route path="/" element={<Inicio />} />
        <Route path="/dashboard/*" element={<DashboardLayout />} />
        <Route path="/auth/*" element={<Auth />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
