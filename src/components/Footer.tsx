import {
  Users,
  MessageSquare,
  FileText,
  Shield,
  Cookie,
} from "lucide-react";

interface FooterProps {
  darkMode: boolean;
  handleAboutClick: () => void;
  handleTermsClick: () => void;
  handlePrivacyClick: () => void;
  handleCookiesClick: () => void;
}

const Footer = ({
  darkMode,
  handleAboutClick,
  handleTermsClick,
  handlePrivacyClick,
  handleCookiesClick,
}: FooterProps) => {
  return (
    <footer
      className={`mt-20 transition-colors duration-300 ${
        darkMode ? "bg-gray-900/80 text-gray-300" : "bg-gray-100 text-gray-600"
      }`}>
      <div className="max-w-7xl mx-auto px-6 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {/* Column 1: Branding */}
          <div>
            <h3 className="text-2xl font-bold mb-4">
              <span className={darkMode ? "text-white" : "text-gray-900"}>
                DSA Study{" "}
              </span>
              <span className="text-orange-500">Hub</span>
            </h3>
            <p className="text-sm leading-relaxed opacity-75">
              The complete platform to master Data Structures and Algorithms.
              Interactive visualizations and practice quizzes to help you
              succeed.
            </p>
          </div>

          {/* Column 4: Connect */}
          <div>
            <h4
              className={`text-sm font-bold uppercase tracking-wider mb-5 ${
                darkMode ? "text-white" : "text-gray-900"
              }`}>
              Connect
            </h4>
            <ul className="space-y-3">
              <li>
                <button
                  onClick={handleAboutClick}
                  className="flex items-center space-x-2 text-sm hover:text-orange-500 transition-colors">
                  <Users size={15} />
                  <span>About Us</span>
                </button>
              </li>
              <li>
                <button className="flex items-center space-x-2 text-sm hover:text-orange-500 transition-colors">
                  <MessageSquare size={15} />
                  <span>Contact</span>
                </button>
              </li>
            </ul>

            {/* Social Icons */}
            <div className="flex items-center space-x-4 mt-8">
              <a
                href="https://github.com/abhintr2006/DSA"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className={`group p-2.5 rounded-xl border transition-all duration-300 hover:-translate-y-1 shadow-lg ${
                  darkMode
                    ? "bg-white/5 border-white/10 hover:bg-[#24292e] hover:border-[#24292e] hover:text-white"
                    : "bg-white border-gray-200 hover:bg-gray-900 hover:text-white"
                }`}>
                <svg
                  viewBox="0 0 24 24"
                  width="20"
                  height="20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round">
                  <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                  <path d="M9 18c-4.51 2-5-2-7-2" />
                </svg>
              </a>
              <a
                href="#"
                aria-label="LinkedIn"
                className={`group p-2.5 rounded-xl border transition-all duration-300 hover:-translate-y-1 shadow-lg ${
                  darkMode
                    ? "bg-white/5 border-white/10 hover:bg-[#0077b5] hover:border-[#0077b5] hover:text-white"
                    : "bg-white border-gray-200 hover:bg-[#0077b5] hover:border-[#0077b5] hover:text-white"
                }`}>
                <svg
                  viewBox="0 0 24 24"
                  width="20"
                  height="20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                  <rect width="4" height="12" x="2" y="9" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
              </a>
              <a
                href="#"
                aria-label="X (Twitter)"
                className={`group p-2.5 rounded-xl border transition-all duration-300 hover:-translate-y-1 shadow-lg ${
                  darkMode
                    ? "bg-white/5 border-white/10 hover:bg-black hover:border-black hover:text-white"
                    : "bg-white border-gray-200 hover:bg-black hover:border-black hover:text-white"
                }`}>
                <svg
                  viewBox="0 0 24 24"
                  width="20"
                  height="20"
                  fill="currentColor">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
              <a
                href="#"
                aria-label="Instagram"
                className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-300 transform hover:-translate-y-1 hover:shadow-lg ${
                  darkMode
                    ? "bg-white/5 border-white/10 hover:bg-linear-to-tr hover:from-[#f9ce34] hover:via-[#ee2a7b] hover:to-[#6228d7] hover:border-transparent hover:text-white"
                    : "bg-white border-gray-200 hover:bg-linear-to-tr hover:from-[#f9ce34] hover:via-[#ee2a7b] hover:to-[#6228d7] hover:border-transparent hover:text-white"
                }`}>
                <svg
                  viewBox="0 0 24 24"
                  width="20"
                  height="20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div
        className={`border-t ${darkMode ? "border-white/10" : "border-gray-700"}`}>
        <div className="max-w-7xl mx-auto px-6 py-5 flex flex-col sm:flex-row items-center justify-between">
          <p className="text-sm opacity-60">© 2026 DSA Study Hub.</p>
          <div className="flex items-center space-x-6 mt-3 sm:mt-0">
            <button
              onClick={handleTermsClick}
              className="text-sm opacity-60 hover:opacity-100 hover:text-orange-500 transition-all flex items-center space-x-1">
              <FileText size={13} />
              <span>Terms</span>
            </button>
            <button
              onClick={handlePrivacyClick}
              className="text-sm opacity-60 hover:opacity-100 hover:text-orange-500 transition-all flex items-center space-x-1">
              <Shield size={13} />
              <span>Privacy</span>
            </button>
            <button
              onClick={handleCookiesClick}
              className="text-sm opacity-60 hover:opacity-100 hover:text-orange-500 transition-all flex items-center space-x-1">
              <Cookie size={13} />
              <span>Cookies</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
