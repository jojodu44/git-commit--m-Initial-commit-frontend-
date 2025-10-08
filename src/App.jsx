import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import PrivateRoute from "./components/PrivateRoute.jsx";
import RobotCenter from "./components/RobotCenter.jsx";

export default function App() {
  return (
    <BrowserRouter>
      <div className="App">
        {/* RobotCenter visible en haut de l'application pour tester */}
        <RobotCenter />

        <Routes>
          {/* Routes publiques */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Route protégée */}
          <Route
            path="/dashboard"
            element={
              <PrivateRoute>
                <Dashboard />
              </PrivateRoute>
            }
          />

          {/* Redirection par défaut vers /login */}
          <Route path="*" element={<Login />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

// Exemple de fonction utilitaire (tu peux la mettre dans un fichier utils.js)
export function calculateTotalPrice(products) {
  if (!Array.isArray(products)) return 0;
  return products.reduce((total, item) => total + (item.price || 0), 0);
}