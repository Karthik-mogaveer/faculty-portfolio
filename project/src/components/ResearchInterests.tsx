import { Lightbulb, Brain, Cloud, Activity, Lock, Cpu } from 'lucide-react';

const ResearchInterests = () => {
  const interests = [
    {
      icon: Brain,
      title: 'Machine Learning & AI',
      description: 'Advanced driver assistance systems, medical image processing, and AI-driven decision making',
      color: 'from-teal-500 to-teal-600'
    },
    {
      icon: Activity,
      title: 'Internet of Things',
      description: 'Wearable devices for health monitoring, IoT applications, and smart systems',
      color: 'from-blue-500 to-blue-600'
    },
    {
      icon: Cloud,
      title: 'Cloud Computing',
      description: 'AWS infrastructure, DevOps tools, and cloud-based applications',
      color: 'from-cyan-500 to-cyan-600'
    },
    {
      icon: Cpu,
      title: 'Data Science',
      description: 'Statistical methods, R programming, and data-driven insights',
      color: 'from-indigo-500 to-indigo-600'
    },
    {
      icon: Lock,
      title: 'Cybersecurity',
      description: 'Emerging trends in cybersecurity and secure system design',
      color: 'from-red-500 to-red-600'
    },
    {
      icon: Lightbulb,
      title: 'Software Engineering',
      description: 'Latest trends, testing methodologies, and industry best practices',
      color: 'from-amber-500 to-amber-600'
    }
  ];

  return (
    <section id="research" className="py-20 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-gray-800 mb-4 text-center">Research Interests</h2>
          <div className="w-20 h-1 bg-teal-600 mx-auto mb-6"></div>
          <p className="text-gray-600 text-center max-w-3xl mx-auto mb-12">
            My research focuses on cutting-edge technologies that bridge theoretical concepts with practical applications,
            exploring innovative solutions in emerging fields of computer science and engineering.
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {interests.map((interest, index) => {
              const Icon = interest.icon;
              return (
                <div
                  key={index}
                  className="bg-white rounded-xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden group"
                >
                  <div className={`h-2 bg-gradient-to-r ${interest.color}`}></div>
                  <div className="p-6">
                    <div className={`w-14 h-14 bg-gradient-to-r ${interest.color} rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                      <Icon className="text-white" size={28} />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-800 mb-3">
                      {interest.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      {interest.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-12 bg-gradient-to-br from-teal-600 to-teal-700 rounded-2xl p-8 text-white shadow-xl">
            <h3 className="text-2xl font-bold mb-4">Current Focus Areas</h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="flex items-start">
                <div className="w-2 h-2 bg-white rounded-full mt-2 mr-3 flex-shrink-0"></div>
                <p className="text-white/90">Generative AI in academic research and publishing</p>
              </div>
              <div className="flex items-start">
                <div className="w-2 h-2 bg-white rounded-full mt-2 mr-3 flex-shrink-0"></div>
                <p className="text-white/90">Control and instrumentation with AI integration</p>
              </div>
              <div className="flex items-start">
                <div className="w-2 h-2 bg-white rounded-full mt-2 mr-3 flex-shrink-0"></div>
                <p className="text-white/90">Blockchain technology applications</p>
              </div>
              <div className="flex items-start">
                <div className="w-2 h-2 bg-white rounded-full mt-2 mr-3 flex-shrink-0"></div>
                <p className="text-white/90">Agile management practices for sustainable development</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ResearchInterests;