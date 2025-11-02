import { Award, Users, BookOpen, TrendingUp } from 'lucide-react';

const Achievements = () => {
  const stats = [
    {
      icon: FileText,
      number: '3',
      label: 'Journal Publications',
      description: 'International & Indian Journals'
    },
    {
      icon: Users,
      number: '7+',
      label: 'Conference Participations',
      description: 'International & National Events'
    },
    {
      icon: BookOpen,
      number: '12+',
      label: 'FDP Courses',
      description: 'Professional Development Programs'
    },
    {
      icon: TrendingUp,
      number: '7+',
      label: 'Years Experience',
      description: 'Teaching & Research'
    }
  ];

  const memberships = [
    {
      organization: 'Institute for Educational Research and Publication (IFERP)',
      type: 'Lifetime Member',
      year: '2023'
    },
    {
      organization: 'International Association of Engineers (IAENG)',
      type: 'Lifetime Member',
      year: '2023'
    }
  ];

  const experience = [
    {
      position: 'Assistant Professor',
      institution: 'Acharya Institute of Technology, Bengaluru',
      period: 'June 2023 - Present',
      current: true
    },
    {
      position: 'Assistant Professor',
      institution: 'SAEFs Angadi Institute of Technology, Belagavi',
      period: 'February 2022 - December 2022',
      current: false
    },
    {
      position: 'Guest Lecturer',
      institution: 'KLEs College of BCA, Khanapur',
      period: 'June 2019 - November 2021',
      current: false
    },
    {
      position: 'Assistant Professor',
      institution: 'KLEs College of BCA and MCA, RLSI, Belagavi',
      period: 'September 2015 - November 2018',
      current: false
    }
  ];

  return (
    <section id="achievements" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-gray-800 mb-4 text-center">Achievements & Experience</h2>
          <div className="w-20 h-1 bg-teal-600 mx-auto mb-12"></div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div
                  key={index}
                  className="bg-gradient-to-br from-teal-50 to-teal-100/50 rounded-xl p-6 text-center hover:shadow-lg transition-shadow"
                >
                  <div className="w-12 h-12 bg-teal-600 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <Icon className="text-white" size={24} />
                  </div>
                  <div className="text-3xl font-bold text-teal-600 mb-2">{stat.number}</div>
                  <div className="font-semibold text-gray-800 mb-1">{stat.label}</div>
                  <div className="text-sm text-gray-600">{stat.description}</div>
                </div>
              );
            })}
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div>
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-teal-600 rounded-lg flex items-center justify-center mr-4">
                  <Award className="text-white" size={24} />
                </div>
                <h3 className="text-2xl font-bold text-gray-800">Professional Memberships</h3>
              </div>
              <div className="space-y-4">
                {memberships.map((membership, index) => (
                  <div
                    key={index}
                    className="bg-gradient-to-r from-gray-50 to-white p-5 rounded-xl border-l-4 border-teal-600 hover:shadow-md transition-shadow"
                  >
                    <h4 className="font-semibold text-gray-800 mb-2">{membership.organization}</h4>
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-teal-600 font-medium">{membership.type}</span>
                      <span className="text-gray-500">Since {membership.year}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-teal-600 rounded-lg flex items-center justify-center mr-4">
                  <TrendingUp className="text-white" size={24} />
                </div>
                <h3 className="text-2xl font-bold text-gray-800">Career Timeline</h3>
              </div>
              <div className="space-y-4">
                {experience.map((exp, index) => (
                  <div
                    key={index}
                    className={`p-5 rounded-xl border-l-4 hover:shadow-md transition-shadow ${
                      exp.current
                        ? 'bg-gradient-to-r from-teal-50 to-teal-100/50 border-teal-600'
                        : 'bg-gradient-to-r from-gray-50 to-white border-gray-300'
                    }`}
                  >
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="font-semibold text-gray-800">{exp.position}</h4>
                      {exp.current && (
                        <span className="px-2 py-1 bg-teal-600 text-white text-xs rounded-full">Current</span>
                      )}
                    </div>
                    <p className="text-gray-600 text-sm mb-1">{exp.institution}</p>
                    <p className="text-gray-500 text-sm">{exp.period}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const FileText = BookOpen;

export default Achievements;