import { ChevronDown } from 'lucide-react';

const Hero = () => {
  const scrollToAbout = () => {
    const element = document.getElementById('about');
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-teal-600 via-teal-700 to-teal-800 overflow-hidden"
    >
      <div className="absolute inset-0 bg-black/20"></div>

      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-1/2 -right-1/4 w-96 h-96 bg-teal-500/20 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-1/2 -left-1/4 w-96 h-96 bg-teal-400/20 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 container mx-auto px-6 text-center">
        <div className="mb-8 animate-fade-in">
          <div className="w-48 h-48 mx-auto mb-6 rounded-full overflow-hidden border-4 border-white shadow-2xl">
            <div className="w-full h-full bg-gradient-to-br from-teal-400 to-teal-600 flex items-center justify-center text-white text-6xl font-bold">
              SM
            </div>
          </div>
        </div>

        <h1 className="text-5xl md:text-6xl font-bold text-white mb-4 animate-slide-up">
          Sheela Maharajpet
        </h1>

        <p className="text-xl md:text-2xl text-white/90 mb-3 animate-slide-up animation-delay-200">
          Assistant Professor
        </p>

        <p className="text-lg md:text-xl text-white/80 mb-8 animate-slide-up animation-delay-300">
          Master in Computer Application
        </p>

        <p className="text-base md:text-lg text-white/70 mb-6 max-w-2xl mx-auto animate-slide-up animation-delay-400">
          Acharya Institute of Technology
        </p>

        <div className="flex flex-wrap justify-center gap-4 mb-12 animate-slide-up animation-delay-500">
          <span className="px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full text-white text-sm">
            Machine Learning
          </span>
          <span className="px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full text-white text-sm">
            Data Science
          </span>
          <span className="px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full text-white text-sm">
            Cloud Computing
          </span>
          <span className="px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full text-white text-sm">
            IoT
          </span>
        </div>

        <button
          onClick={scrollToAbout}
          className="animate-bounce inline-flex items-center justify-center w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm hover:bg-white/30 transition-colors"
        >
          <ChevronDown className="text-white" size={24} />
        </button>
      </div>
    </section>
  );
};

export default Hero;