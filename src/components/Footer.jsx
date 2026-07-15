import React from 'react';
import { Link } from 'react-scroll';
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from 'react-icons/fa';
import { useTranslation } from 'react-i18next';

const Footer = () => {
  const { t } = useTranslation();
  return (
    <footer className="bg-gray-900 text-gray-300 pt-16 pb-8 border-t border-gray-800">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          <div>
            <h3 className="text-2xl font-bold text-white mb-4">Khushi Solar Panel</h3>
            <p className="text-gray-400 mb-6 leading-relaxed">
              {t('footer.desc')}
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-primary-600 hover:text-white transition-colors">
                <FaFacebookF />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-primary-600 hover:text-white transition-colors">
                <FaTwitter />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-primary-600 hover:text-white transition-colors">
                <FaInstagram />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-primary-600 hover:text-white transition-colors">
                <FaLinkedinIn />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-xl font-semibold text-white mb-6 relative inline-block">
              {t('footer.links')}
              <span className="absolute -bottom-2 left-0 w-12 h-1 bg-primary-500 rounded-full"></span>
            </h4>
            <ul className="space-y-3">
              {[
                { name: t('nav.home'), to: 'home' },
                { name: t('nav.about'), to: 'about' },
                { name: t('nav.projects'), to: 'projects' },
                { name: t('nav.reviews'), to: 'reviews' },
                { name: t('nav.contact'), to: 'contact' }
              ].map((link, index) => (
                <li key={index}>
                  <Link
                    to={link.to}
                    smooth={true}
                    duration={500}
                    className="hover:text-primary-400 transition-colors cursor-pointer flex items-center gap-2"
                  >
                    <span className="text-primary-500 text-xs">▸</span> {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xl font-semibold text-white mb-6 relative inline-block">
              {t('footer.services')}
              <span className="absolute -bottom-2 left-0 w-12 h-1 bg-primary-500 rounded-full"></span>
            </h4>
            <ul className="space-y-3">
              {[
                t('services.resTitle'),
                t('services.comTitle'),
                t('services.indTitle'),
                t('services.agrTitle')
              ].map((service, index) => (
                <li key={index} className="hover:text-primary-400 transition-colors flex items-center gap-2 cursor-pointer">
                  <span className="text-primary-500 text-xs">▸</span> {service}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xl font-semibold text-white mb-6 relative inline-block">
              {t('footer.contact')}
              <span className="absolute -bottom-2 left-0 w-12 h-1 bg-primary-500 rounded-full"></span>
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <span className="text-primary-500 mt-1">📍</span>
                <span>Head Office: B-161, RK Puram, Kota Raj.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-primary-500 mt-1">📍</span>
                <span>Branch: Rawatbhatta main road, nayaganv kota, Raj.</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="text-primary-500">📞</span>
                <span>+91 9667744774 | 8619118467</span>
              </li>
              <li className="flex items-center gap-3 text-sm">
                <span className="font-semibold text-white">GSTIN:</span>
                <span className="uppercase">08ARBPN9229N3Z4</span>
              </li>
              <li className="flex items-center gap-3 text-sm">
                <span className="font-semibold text-white">License No:</span>
                <span>15592</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm text-gray-400 text-center md:text-left mb-4 md:mb-0">
            &copy; {new Date().getFullYear()} Khushi Solar Panel. {t('footer.rights')}
          </p>
          <div className="flex gap-6 text-sm text-gray-400">
            <a href="#" className="hover:text-white transition-colors">{t('footer.privacy')}</a>
            <a href="#" className="hover:text-white transition-colors">{t('footer.terms')}</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
