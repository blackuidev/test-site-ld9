import { Code } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-black text-gray-400" id="contact">
      <div className="container mx-auto px-6 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="flex items-center gap-2 text-xl font-bold text-white mb-4 md:mb-0">
            <Code className="w-7 h-7 text-purple-400" />
            <span>muhilanorg</span>
          </div>
          <div className="text-center md:text-right">
            <p>&copy; {new Date().getFullYear()} muhilanorg. All rights reserved.</p>
            <p>Your Vision, Our Code.</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
