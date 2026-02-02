import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { SearchBar } from "./SearchBar";

export const Navbar=() => {
    
    //efeito de scroll na navbar
    const [isScrolled, setIsScrolled] = useState(false);
    useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return <header className={`fixed top-0 left-0 right-0 transition-all duration-500 ${isScrolled ? "glass py-5": "bg-primary py-7"} z-50`}>
        <nav className="container mx-auto px-6 md:my-0 -my-3 flex items-center justify-between">
            {/* Logo */}
            <a href="#" className="text-md md:text-xl font-bold tracking-tight hover:text-border">
                Pokemon
            </a>


            {/* Barra pesquisa */}
            <div className="flex-1 mx-4 max-w-md md:max-w-sm transition-all">
                <SearchBar/>
            </div>


            {/* Navegacao */}
            <div className=" items-center">
                <div className="grid rounded-xl md:flex md:items-center md:rounded-full md:gap-1 glass  px-2 py-1">
                    <Link to="/" className="flex justify-center px-4 py-2 text-sm md:text-sm text-muted hover:text-text rounded-xl md:rounded-full hover:bg-border/20">
                        Pokedex
                    </Link>

                    <Link to="/games" className=" flex justify-center px-4 py-2 text-sm md:text-md text-muted hover:text-text rounded-xl md:rounded-full hover:bg-border/20">
                        Games
                    </Link>
                </div>

            </div>

        </nav>

    </header>
}