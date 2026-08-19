import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Services from "./pages/Services";
import Menu from "./pages/Menu";
import Help from "./pages/Help";

import Auth from "./pages/Auth";
import Login from "./pages/Login";
import Signup from "./pages/Signup";

import { AuthProvider } from "./context/AuthContext";

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>

        <Routes>

          {/* AUTH */}
          <Route path="/" element={<Auth />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />

          {/* HOME */}
          <Route path="/home" element={<Home />} />

          {/* SEPARATE PAGES */}
          <Route path="/services" element={<Services />} />
          <Route path="/menu" element={<Menu />} />
          <Route path="/help" element={<Help />} />

        </Routes>

      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;