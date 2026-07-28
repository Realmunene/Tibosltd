import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faFacebookF, faInstagram, faXTwitter, faTiktok } from "@fortawesome/free-brands-svg-icons";
import { faPhone, faEnvelope } from "@fortawesome/free-solid-svg-icons";

const Topcon = () => {
  return (
    <div className="w-full bg-black text-sm px-4 sm:px-8 lg:px-20 py-2 sticky top-0 z-50">
      <div className="max-w-[1550px] mx-auto">
        {/* Contacts - centered on mobile, side by side on larger screens */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-1 sm:gap-0">
          
          {/* LEFT: CONTACTS - centered on mobile */}
          <div className="flex items-center justify-center gap-3 sm:gap-6 text-white w-full sm:w-auto">
            <a
              href="tel:+254729491343"
              className="flex items-center gap-1.5 sm:gap-2 hover:text-[#FF9306] transition-colors duration-300 whitespace-nowrap"
            >
              <FontAwesomeIcon icon={faPhone} className="h-3 w-3 sm:h-4 sm:w-4 text-[#FF9306]" />
              <span className="text-[11px] sm:text-sm">+254 795 841 227</span>
            </a>

            <a
              href="mailto:tibosltd@gmail.com" 
              className="flex items-center gap-1.5 sm:gap-2 hover:text-[#FF9306] transition-colors duration-300 whitespace-nowrap"
            >
              <FontAwesomeIcon icon={faEnvelope} className="h-3 w-3 sm:h-4 sm:w-4 text-[#FF9306]" />
              <span className="text-[11px] sm:text-sm">tibosltd@gmail.com</span>
            </a>
          </div>

          {/* RIGHT: SOCIAL ICONS - centered on mobile */}
          <div className="flex items-center justify-center gap-4 sm:gap-5 w-full sm:w-auto mt-0.5 sm:mt-0">
            <a
              href="#"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white hover:text-[#FF9306] transition-colors duration-300"
            >
              <FontAwesomeIcon icon={faFacebookF} className="text-sm sm:text-lg" />
            </a>

            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white hover:text-[#FF9306] transition-colors duration-300"
            >
              <FontAwesomeIcon icon={faInstagram} className="text-sm sm:text-lg" />
            </a>

            <a
              href="https://x.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white hover:text-[#FF9306] transition-colors duration-300"
            >
              <FontAwesomeIcon icon={faXTwitter} className="text-sm sm:text-lg" />
            </a>

            <a
              href="https://tiktok.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white hover:text-[#FF9306] transition-colors duration-300"
            >
              <FontAwesomeIcon icon={faTiktok} className="text-sm sm:text-lg" />
            </a>
          </div>

        </div>
      </div>
    </div>
  )
}

export default Topcon;