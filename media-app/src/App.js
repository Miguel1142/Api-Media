import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import Genero from "./pages/Genero";

function App() {

  return (

    <Router>

      <Navbar />

      <div className="container mt-4">

        <Routes>

          <Route path="/" element={<Home />} />

          <Route path="/generos" element={<Genero />} />

        </Routes>

      </div>

    </Router>

  );
}

export default App;