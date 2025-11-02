import { Mail, Linkedin, Github, Twitter } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="text-xl font-bold mb-4">Sheela Maharajpet</h3>
              <p className="text-gray-400 leading-relaxed">
                Assistant Professor at Acharya Institute of Technology, dedicated to advancing research
                in Machine Learning, Data Science, and Cloud Computing.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-bold mb-4">Quick Links</h3>
              <ul className="space-y-2">
                <li>
                  <a
                    href="#about"
                    className="text-gray-400 hover:text-teal-400 transition-colors"
                  >
                    About
                  </a>
                </li>
                <li>
                  <a
                    href="#publications"
                    className="text-gray-400 hover:text-teal-400 transition-colors"
                  >
                    Publications
                  </a>
                </li>
                <li>
                  <a
                    href="#research"
                    className="text-gray-400 hover:text-teal-400 transition-colors"
                  >
                    Research
                  </a>
                </li>
                <li>
                  <a
                    href="#contact"
                    className="text-gray-400 hover:text-teal-400 transition-colors"
                  >
                    Contact
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xl font-bold mb-4">Connect</h3>
              <div className="flex space-x-4">
                <a
                  href="mailto:sheela@acharya.ac.in"
                  className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-teal-600 transition-colors"
                  aria-label="Email"
                >
                  <Mail size={20} />
                </a>
                <a
                  href="#"
                  className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-teal-600 transition-colors"
                  aria-label="LinkedIn"
                >
                  <Linkedin size={20} />
                </a>
                <a
                  href="#"
                  className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-teal-600 transition-colors"
                  aria-label="GitHub"
                >
                  <Github size={20} />
                </a>
                <a
                  href="#"
                  className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-teal-600 transition-colors"
                  aria-label="Twitter"
                >
                  <Twitter size={20} />
                </a>
              </div>
              <p className="text-gray-400 mt-4 text-sm">
                Member of IFERP & IAENG
              </p>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8 text-center text-gray-400 text-sm">
            <p>
              &copy; {currentYear} Sheela Maharajpet. All rights reserved.
            </p>
            <p className="mt-2">
              Acharya Institute of Technology, Bangalore
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;