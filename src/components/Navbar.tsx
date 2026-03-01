import React, { useState } from "react";
import { navLinks } from "@/lib/constants";
import { Menu, X, Code } from "lucide-react";
import { Button } from "@/components/lightswind/button";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-black/30 backdrop-blur-lg">
      <nav className="container mx-auto px-6 py-4 flex justify-between items-center">
        <a href="#" className="flex items-center gap-2 text-2xl font-bold text-white">
          <Code className="w-8 h-8 text-purple-400" />
          <span>muhilanorg</span>
        </a>

        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <a key={link.name} href={link.href} className="text-gray-300 hover:text-white transition-colors">
              {link.name}
            </a>
          ))}
        </div>

        <div className="hidden md:block">
          <Button variant="secondary" className="bg-purple-600 hover:bg-purple-700 text-white">
            Get a Quote
          </Button>
        </div>

        <div className="md:hidden">
          <button onClick={() => setIsOpen(!isOpen)} className="text-gray-300 hover:text-white focus:outline-none">
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-black/50 backdrop-blur-xl">
          <div className="px-6 pt-2 pb-4 space-y-2 flex flex-col items-center">
            {navLinks.map((link) => (
              <a key={link.name} href={link.href} className="block text-gray-300 hover:text-white transition-colors py-2">
                {link.name}
              </a>
            ))}
            <Button variant="secondary" className="w-full mt-4 bg-purple-600 hover:bg-purple-700 text-white">
              Get a Quote
            </Button>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
