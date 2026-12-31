import React from "react";
import { FaXTwitter } from "react-icons/fa6";
import { FaFacebook, FaGithub, FaInstagram, FaLinkedin } from "react-icons/fa";
import { useTranslation } from "react-i18next";
import { footerLinks } from "@/data/navigation";

const Footer: React.FC = () => {
  const { t } = useTranslation();

  const scrollToSection = (elemId: string) => {
    const targetElement = document.querySelector(elemId);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: "smooth" });
    }
  };
  return (
    <footer className="bg-slate-950 dark:bg-transparent">
      <div className="max-w-screen-xl px-4 py-12 mx-auto space-y-8 overflow-hidden sm:px-6 lg:px-8">
        <nav className="flex flex-wrap justify-center -mx-5 -my-2">
          {footerLinks.map((link) => (
            <div className="px-5 py-2" key={link.href}>
              <button
                aria-label="Footer Nav Link"
                onClick={() => scrollToSection(link.href)}
                className="text-base leading-6 text-gray-300 hover:text-gray-400 dark:text-gray-300 dark:hover:text-white"
              >
                {t(link.title)}
              </button>
            </div>
          ))}
        </nav>
        <div className="flex justify-center mt-8 space-x-6">
          <a
            aria-label="Twitter Profile"
            href="https://www.facebook.com/athi.vignesh.58/"
            className="text-gray-400 hover:text-gray-500"
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className="sr-only">Facebook</span>
            <FaFacebook className="w-6 h-6" />
          </a>
          <a
            aria-label="Instagram Profile"
            href="https://www.instagram.com/shiva_devotee_athi"
            className="text-gray-400 hover:text-gray-500"
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className="sr-only">Instagram</span>
            <FaInstagram className="w-6 h-6" />
          </a>
          <a
            aria-label="Twitter Profile"
            href="https://twitter.com/shiva_devotee"
            className="text-gray-400 hover:text-gray-500"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaXTwitter className="w-6 h-6" />
          </a>
          <a
            aria-label="Github Profile"
            href="https://github.com/shiva-devotee-athi"
            className="text-gray-400 hover:text-gray-500"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaGithub className="w-6 h-6" />
          </a>
          <a
            aria-label="Linkedin Profile"
            href="https://www.linkedin.com/in/vijayathiraj"
            className="text-gray-400 hover:text-gray-500"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaLinkedin className="w-6 h-6" />
          </a>
        </div>
        <p className="mt-8 text-base leading-6 text-center text-gray-400">
          © 2025 Vijayathiraj, {t("Just a simple work of imagination.")}
        </p>
      </div>
    </footer>
  );
};

export default Footer;
