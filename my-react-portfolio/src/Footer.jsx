import { Facebook, Github, Youtube, Instagram } from "lucide-react";

function Footer() {
  return (
    <footer id="contact-section" className="bg-blue-900 text-white py-6">
      <div className="max-w-6xl mx-auto text-center">
        {/* Social Icons */}
        <div className="flex justify-center space-x-6 mb-4">
          <a
            href="https://www.facebook.com/johnrobert.arevalo.92"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-blue-400 transition"
          >
            <Facebook className="w-6 h-6" />
          </a>

          <a
            href="https://github.com/Jra-Artist"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-gray-300 transition"
          >
            <Github className="w-6 h-6" />
          </a>

          <a
            href="https://www.youtube.com/@jraartist4444"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-red-500 transition"
          >
            <Youtube className="w-6 h-6" />
          </a>

          <a
            href="https://www.instagram.com/jra.artist02/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-pink-400 transition"
          >
            <Instagram className="w-6 h-6" />
          </a>
        </div>

        <p className="text-sm">© 2024 JRA Artist. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
