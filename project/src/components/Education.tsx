import { GraduationCap, BookOpen } from 'lucide-react';

const Education = () => {
  const fdpCourses = [
    {
      title: 'FDP on Recent Advances in Control and Instrumentation with Integration of Artificial Intelligence',
      institution: 'UEM, Kolkata',
      year: '2024',
      duration: '5 days'
    },
    {
      title: 'International FDP on Latest Trends and Techniques in Software Engineering: An Industry Perspective',
      institution: 'Christ University',
      year: '2024',
      duration: '7 days'
    },
    {
      title: 'FDP on Recent Trends and Applications in Data Science',
      institution: 'Sister Niveditha University, Kolkata',
      year: '2024',
      duration: '5 days'
    },
    {
      title: 'The Future of Generative AI in Academic Research and Publishing',
      institution: 'Institute of Engineering and Management, Saltlake',
      year: '2024',
      duration: '5 days'
    },
    {
      title: 'FDP on Cloud Infrastructure (AWS)',
      institution: 'JNTUK University College of Engineering Narasaraopet',
      year: '2023',
      duration: '5 days'
    },
    {
      title: 'NPTEL-AICTE Faculty Development Programme on Software Testing',
      institution: 'IIT Kharagpur',
      year: '2022',
      duration: '4 weeks'
    },
  ];

  return (
    <section id="education" className="py-20 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-gray-800 mb-4 text-center">Education & Training</h2>
          <div className="w-20 h-1 bg-teal-600 mx-auto mb-12"></div>

          <div className="mb-16">
            <div className="flex items-center mb-8">
              <div className="w-12 h-12 bg-teal-600 rounded-lg flex items-center justify-center mr-4">
                <BookOpen className="text-white" size={24} />
              </div>
              <h3 className="text-2xl font-bold text-gray-800">Recent Professional Development</h3>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {fdpCourses.map((course, index) => (
                <div
                  key={index}
                  className="bg-white p-6 rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 border border-gray-100 hover:border-teal-200 group"
                >
                  <div className="flex items-start justify-between mb-3">
                    <h4 className="font-semibold text-gray-800 group-hover:text-teal-600 transition-colors line-clamp-2">
                      {course.title}
                    </h4>
                    <span className="ml-4 px-3 py-1 bg-teal-100 text-teal-700 rounded-full text-sm font-medium whitespace-nowrap">
                      {course.year}
                    </span>
                  </div>
                  <p className="text-gray-600 text-sm mb-2">{course.institution}</p>
                  <p className="text-teal-600 text-sm font-medium">{course.duration}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-gradient-to-br from-teal-600 to-teal-700 rounded-2xl p-8 text-white shadow-xl">
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center mr-4">
                <GraduationCap className="text-white" size={24} />
              </div>
              <h3 className="text-2xl font-bold">Continuous Learning</h3>
            </div>
            <p className="text-white/90 leading-relaxed">
              Completed 12+ Faculty Development Programs in the last 3 years, covering cutting-edge topics including
              Artificial Intelligence, Machine Learning, Cloud Computing (AWS), Data Science, Generative AI, IoT,
              Blockchain Technology, and Software Engineering practices. Committed to staying current with the latest
              technological advancements and pedagogical methods.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;