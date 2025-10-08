import { useContext } from 'react';
import { Facebook, Twitter, Github, Linkedin, Mail } from 'lucide-react';
import { context } from '../../context/AppContext';

export function Footer() {
  const { theme } = useContext(context);

  return (
    <footer className={theme === 'dark' ? 'bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 border-t border-slate-800' : 'bg-gradient-to-br from-slate-50 via-white to-slate-50 border-t border-slate-200'}>
      <div className="mx-auto max-w-7xl px-6 py-12 lg:py-16">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-cyan-500 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">E</span>
              </div>
              <span className={theme === 'dark' ? 'text-2xl font-bold bg-gradient-to-r from-white to-slate-300 bg-clip-text text-transparent' : 'text-2xl font-bold bg-gradient-to-r from-slate-900 to-slate-700 bg-clip-text text-transparent'}>
                ERP
              </span>
            </div>
            <p className={theme === 'dark' ? 'text-slate-400 leading-relaxed mb-6 max-w-sm' : 'text-slate-600 leading-relaxed mb-6 max-w-sm'}>
              Empowering businesses with innovative solutions for seamless operations and growth.
            </p>
            <div className="flex gap-3">
              <a
                href="#"
                className={theme === 'dark' ? 'w-10 h-10 rounded-lg bg-slate-800 flex items-center justify-center text-slate-400 hover:bg-blue-600 hover:text-white transition-all duration-300 hover:scale-110' : 'w-10 h-10 rounded-lg bg-slate-100 flex items-center justify-center text-slate-600 hover:bg-blue-600 hover:text-white transition-all duration-300 hover:scale-110'}
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="#"
                className={theme === 'dark' ? 'w-10 h-10 rounded-lg bg-slate-800 flex items-center justify-center text-slate-400 hover:bg-blue-400 hover:text-white transition-all duration-300 hover:scale-110' : 'w-10 h-10 rounded-lg bg-slate-100 flex items-center justify-center text-slate-600 hover:bg-blue-400 hover:text-white transition-all duration-300 hover:scale-110'}
                aria-label="Twitter"
              >
                <Twitter className="w-4 h-4" />
              </a>
              <a
                href="#"
                className={theme === 'dark' ? 'w-10 h-10 rounded-lg bg-slate-800 flex items-center justify-center text-slate-400 hover:bg-slate-700 hover:text-white transition-all duration-300 hover:scale-110' : 'w-10 h-10 rounded-lg bg-slate-100 flex items-center justify-center text-slate-600 hover:bg-slate-900 hover:text-white transition-all duration-300 hover:scale-110'}
                aria-label="GitHub"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href="#"
                className={theme === 'dark' ? 'w-10 h-10 rounded-lg bg-slate-800 flex items-center justify-center text-slate-400 hover:bg-blue-700 hover:text-white transition-all duration-300 hover:scale-110' : 'w-10 h-10 rounded-lg bg-slate-100 flex items-center justify-center text-slate-600 hover:bg-blue-700 hover:text-white transition-all duration-300 hover:scale-110'}
                aria-label="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href="#"
                className={theme === 'dark' ? 'w-10 h-10 rounded-lg bg-slate-800 flex items-center justify-center text-slate-400 hover:bg-cyan-600 hover:text-white transition-all duration-300 hover:scale-110' : 'w-10 h-10 rounded-lg bg-slate-100 flex items-center justify-center text-slate-600 hover:bg-cyan-600 hover:text-white transition-all duration-300 hover:scale-110'}
                aria-label="Email"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-8">
            <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
              <div>
                <h3 className={theme === 'dark' ? 'text-sm font-semibold text-white mb-4 uppercase tracking-wider' : 'text-sm font-semibold text-slate-900 mb-4 uppercase tracking-wider'}>
                  Company
                </h3>
                <ul className="space-y-3">
                  <li>
                    <a
                      href="#"
                      className={theme === 'dark' ? 'text-slate-400 hover:text-blue-400 transition-colors duration-200 text-sm' : 'text-slate-600 hover:text-blue-600 transition-colors duration-200 text-sm'}
                    >
                      About Us
                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      className={theme === 'dark' ? 'text-slate-400 hover:text-blue-400 transition-colors duration-200 text-sm' : 'text-slate-600 hover:text-blue-600 transition-colors duration-200 text-sm'}
                    >
                      Careers
                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      className={theme === 'dark' ? 'text-slate-400 hover:text-blue-400 transition-colors duration-200 text-sm' : 'text-slate-600 hover:text-blue-600 transition-colors duration-200 text-sm'}
                    >
                      Press Kit
                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      className={theme === 'dark' ? 'text-slate-400 hover:text-blue-400 transition-colors duration-200 text-sm' : 'text-slate-600 hover:text-blue-600 transition-colors duration-200 text-sm'}
                    >
                      Blog
                    </a>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className={theme === 'dark' ? 'text-sm font-semibold text-white mb-4 uppercase tracking-wider' : 'text-sm font-semibold text-slate-900 mb-4 uppercase tracking-wider'}>
                  Products
                </h3>
                <ul className="space-y-3">
                  <li>
                    <a
                      href="#"
                      className={theme === 'dark' ? 'text-slate-400 hover:text-blue-400 transition-colors duration-200 text-sm' : 'text-slate-600 hover:text-blue-600 transition-colors duration-200 text-sm'}
                    >
                      Features
                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      className={theme === 'dark' ? 'text-slate-400 hover:text-blue-400 transition-colors duration-200 text-sm' : 'text-slate-600 hover:text-blue-600 transition-colors duration-200 text-sm'}
                    >
                      Pricing
                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      className={theme === 'dark' ? 'text-slate-400 hover:text-blue-400 transition-colors duration-200 text-sm' : 'text-slate-600 hover:text-blue-600 transition-colors duration-200 text-sm'}
                    >
                      Integrations
                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      className={theme === 'dark' ? 'text-slate-400 hover:text-blue-400 transition-colors duration-200 text-sm' : 'text-slate-600 hover:text-blue-600 transition-colors duration-200 text-sm'}
                    >
                      Updates
                    </a>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className={theme === 'dark' ? 'text-sm font-semibold text-white mb-4 uppercase tracking-wider' : 'text-sm font-semibold text-slate-900 mb-4 uppercase tracking-wider'}>
                  Support
                </h3>
                <ul className="space-y-3">
                  <li>
                    <a
                      href="#"
                      className={theme === 'dark' ? 'text-slate-400 hover:text-blue-400 transition-colors duration-200 text-sm' : 'text-slate-600 hover:text-blue-600 transition-colors duration-200 text-sm'}
                    >
                      Help Center
                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      className={theme === 'dark' ? 'text-slate-400 hover:text-blue-400 transition-colors duration-200 text-sm' : 'text-slate-600 hover:text-blue-600 transition-colors duration-200 text-sm'}
                    >
                      Documentation
                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      className={theme === 'dark' ? 'text-slate-400 hover:text-blue-400 transition-colors duration-200 text-sm' : 'text-slate-600 hover:text-blue-600 transition-colors duration-200 text-sm'}
                    >
                      Community
                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      className={theme === 'dark' ? 'text-slate-400 hover:text-blue-400 transition-colors duration-200 text-sm' : 'text-slate-600 hover:text-blue-600 transition-colors duration-200 text-sm'}
                    >
                      Contact
                    </a>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className={theme === 'dark' ? 'text-sm font-semibold text-white mb-4 uppercase tracking-wider' : 'text-sm font-semibold text-slate-900 mb-4 uppercase tracking-wider'}>
                  Legal
                </h3>
                <ul className="space-y-3">
                  <li>
                    <a
                      href="#"
                      className={theme === 'dark' ? 'text-slate-400 hover:text-blue-400 transition-colors duration-200 text-sm' : 'text-slate-600 hover:text-blue-600 transition-colors duration-200 text-sm'}
                    >
                      Privacy
                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      className={theme === 'dark' ? 'text-slate-400 hover:text-blue-400 transition-colors duration-200 text-sm' : 'text-slate-600 hover:text-blue-600 transition-colors duration-200 text-sm'}
                    >
                      Terms
                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      className={theme === 'dark' ? 'text-slate-400 hover:text-blue-400 transition-colors duration-200 text-sm' : 'text-slate-600 hover:text-blue-600 transition-colors duration-200 text-sm'}
                    >
                      Cookies
                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      className={theme === 'dark' ? 'text-slate-400 hover:text-blue-400 transition-colors duration-200 text-sm' : 'text-slate-600 hover:text-blue-600 transition-colors duration-200 text-sm'}
                    >
                      Licenses
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        <div className={theme === 'dark' ? 'mt-12 pt-8 border-t border-slate-800' : 'mt-12 pt-8 border-t border-slate-200'}>
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className={theme === 'dark' ? 'text-sm text-slate-400 text-center md:text-left' : 'text-sm text-slate-600 text-center md:text-left'}>
              © 2024 ERP Solutions. All rights reserved.
            </p>
            <div className="flex gap-6">
              <a
                href="#"
                className={theme === 'dark' ? 'text-sm text-slate-400 hover:text-blue-400 transition-colors duration-200' : 'text-sm text-slate-600 hover:text-blue-600 transition-colors duration-200'}
              >
                Status
              </a>
              <a
                href="#"
                className={theme === 'dark' ? 'text-sm text-slate-400 hover:text-blue-400 transition-colors duration-200' : 'text-sm text-slate-600 hover:text-blue-600 transition-colors duration-200'}
              >
                Sitemap
              </a>
              <a
                href="#"
                className={theme === 'dark' ? 'text-sm text-slate-400 hover:text-blue-400 transition-colors duration-200' : 'text-sm text-slate-600 hover:text-blue-600 transition-colors duration-200'}
              >
                Accessibility
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
