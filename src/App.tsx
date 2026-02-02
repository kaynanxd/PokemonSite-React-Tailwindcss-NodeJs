import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Footer } from "./components/Footer";
import { Navbar } from "./components/Navbar";
import { Home } from "./sections/Home";
import { Pokemons } from "./sections/Pokemons";
import { Games } from "./sections/Games";
import { HomeGames } from "./sections/HomeGames";

function App() {
  return (
    <Router basename="/PokemonSite-React-Tailwindcss-NodeJs">
      <div className="min-h-screen overflow-x-hidden">
        <Navbar />
        
        <Routes>
          <Route 
            path="/" 
            element={<>
                <Home />
                <Pokemons /> </> } />

          <Route 
            path="/games" 
            element={ <>
                <HomeGames />
                <Games /> </> } />
        </Routes>

        <Footer />
      </div>
    </Router>
  );
}

export default App;