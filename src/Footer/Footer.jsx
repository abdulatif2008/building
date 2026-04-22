import React from "react";
import { Link } from "react-router-dom";
import {
  HiOutlineGlobeAlt,
  HiOutlineEnvelope,
} from "react-icons/hi2";

const Footer = () => {
  return (
    <footer className="bg-[#172554] text-white mt-20">
      
      <div className="max-w-[1200px] mx-auto px-4 py-14 sm:py-16">
        
        {/* GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          
          {/* Company */}
          <div>
            <h3 className="text-base sm:text-lg font-semibold mb-4 leading-snug">
              Yagona Buyurtmachi <br /> Hizmatig I.K.D.M
            </h3>
            <p className="text-sm text-gray-300 leading-relaxed">
              Sizning ishonchingiz — bizning muvaffaqiyatimiz.
              Biz bilan kelajakni quring.
            </p>
          </div>

          {/* Menu */}
          <div>
            <h4 className="text-xs sm:text-sm font-semibold mb-4 tracking-wide uppercase">
              MENYU
            </h4>

            <ul className="space-y-2 text-sm text-gray-300">
              <li>
                <Link to="/" className="hover:text-white transition">
                  Bosh sahifa
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-white transition">
                  Kompaniya haqida
                </Link>
              </li>
              <li>
                <Link to="/projects" className="hover:text-white transition">
                  Obyektlar
                </Link>
              </li>
              <li>
                <Link to="/news" className="hover:text-white transition">
                  Yangiliklar
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-xs sm:text-sm font-semibold mb-4 tracking-wide uppercase">
              XIZMATLAR
            </h4>

            <ul className="space-y-2 text-sm text-gray-300">
              <li className="hover:text-white transition cursor-pointer">
                Loyiha boshqaruvi
              </li>
              <li className="hover:text-white transition cursor-pointer">
                Texnik nazorat
              </li>
              <li className="hover:text-white transition cursor-pointer">
                Arxitektura
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-xs sm:text-sm font-semibold mb-4 tracking-wide uppercase">
              ALOQA
            </h4>

            <p className="text-sm text-gray-300 mb-2">
              Toshkent sh., Mirobod tumani, 12-uy
            </p>

            <p className="text-sm text-gray-300 mb-4">
              +998 71 123 45 67
            </p>

            {/* Icons */}
            <div className="flex items-center gap-4 text-gray-300">
              
              <a
                href="#"
                className="p-2 rounded-full hover:bg-white/10 hover:text-white transition"
              >
                <HiOutlineGlobeAlt className="text-xl" />
              </a>

              <a
                href="#"
                className="p-2 rounded-full hover:bg-white/10 hover:text-white transition"
              >
                <HiOutlineEnvelope className="text-xl" />
              </a>

            </div>
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="border-t border-white/10 py-4 text-center text-xs sm:text-sm text-gray-400">
        © 2024 Struktura Engineering. Barcha huquqlar himoyalangan.
      </div>
    </footer>
  );
};

export default Footer;