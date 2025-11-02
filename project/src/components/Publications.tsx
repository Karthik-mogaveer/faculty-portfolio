import { FileText, ExternalLink } from 'lucide-react';

const Publications = () => {
  const journals = [
    {
      title: 'Exploring the Confluence of Technology and Driving: An Examination of Advanced Driver Assistance Systems',
      journal: 'Indonesian Journal of Engineering Research',
      date: 'February 2024',
      volume: '4',
      issue: '2',
      type: 'International'
    },
    {
      title: 'A Review on Wearable Devices for Animal Health Monitoring',
      journal: 'East African Scholars Journal of Engineering and Computer Sciences',
      date: 'February 2024',
      volume: '7',
      issue: '2',
      type: 'International'
    },
    {
      title: 'Medical Image Processing Using Machine Learning',
      journal: 'IRE Journals',
      date: 'July 2023',
      volume: '7',
      issue: '1',
      type: 'Indian'
    }
  ];

  const conferences = [
    {
      title: 'International Conference on Computing Paradigms AIML, Data Science, IoT, Cybersecurity, and Multimedia Technologies (ICCP-2024)',
      location: 'Bangalore, Karnataka',
      date: 'October 2024',
      organizer: 'Acharya Institute of Technology',
      type: 'International'
    },
    {
      title: 'International Conference on Advanced Communication and Computational Devices (ICACCD 2024)',
      location: 'Bangalore, Karnataka',
      date: 'October 2024',
      organizer: 'Acharya Institute of Technology',
      type: 'International'
    },
    {
      title: 'International Conference on Emergency Trends in Cybersecurity & AI with IOT',
      location: 'Guntur, Andhra Pradesh',
      date: 'August 2024',
      organizer: 'KL University',
      type: 'Indian'
    },
    {
      title: '2024 IEEE International Conference on Recent Innovation in Smart and Sustainable Technology (ICRISST)',
      location: 'Bengaluru, Karnataka',
      date: 'March 2024',
      organizer: 'Presidency University',
      type: 'International'
    },
    {
      title: 'SAMVIT-2023',
      location: 'Bangalore, Karnataka',
      date: 'August 2023',
      organizer: 'St.Claret College',
      type: 'International'
    }
  ];

  return (
    <section id="publications" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-gray-800 mb-4 text-center">Publications & Conferences</h2>
          <div className="w-20 h-1 bg-teal-600 mx-auto mb-12"></div>

          <div className="mb-16">
            <div className="flex items-center mb-8">
              <div className="w-12 h-12 bg-teal-600 rounded-lg flex items-center justify-center mr-4">
                <FileText className="text-white" size={24} />
              </div>
              <h3 className="text-2xl font-bold text-gray-800">Journal Publications</h3>
            </div>

            <div className="space-y-6">
              {journals.map((pub, index) => (
                <div
                  key={index}
                  className="bg-gradient-to-r from-gray-50 to-white p-6 rounded-xl shadow-sm hover:shadow-md transition-all duration-300 border-l-4 border-teal-600"
                >
                  <div className="flex items-start justify-between mb-3">
                    <h4 className="font-semibold text-gray-800 text-lg pr-4 leading-relaxed">
                      {pub.title}
                    </h4>
                    <span className={`px-3 py-1 rounded-full text-xs font-medium whitespace-nowrap ${
                      pub.type === 'International'
                        ? 'bg-teal-100 text-teal-700'
                        : 'bg-blue-100 text-blue-700'
                    }`}>
                      {pub.type}
                    </span>
                  </div>
                  <p className="text-gray-600 mb-2 italic">{pub.journal}</p>
                  <div className="flex flex-wrap gap-4 text-sm text-gray-500">
                    <span>{pub.date}</span>
                    <span>•</span>
                    <span>Volume {pub.volume}, Issue {pub.issue}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-center mb-8">
              <div className="w-12 h-12 bg-teal-600 rounded-lg flex items-center justify-center mr-4">
                <ExternalLink className="text-white" size={24} />
              </div>
              <h3 className="text-2xl font-bold text-gray-800">Conference Participations</h3>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {conferences.map((conf, index) => (
                <div
                  key={index}
                  className="bg-white p-6 rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 border border-gray-100 hover:border-teal-200 group"
                >
                  <div className="flex items-start justify-between mb-3">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      conf.type === 'International'
                        ? 'bg-teal-100 text-teal-700'
                        : 'bg-blue-100 text-blue-700'
                    }`}>
                      {conf.type}
                    </span>
                    <span className="text-sm text-gray-500">{conf.date}</span>
                  </div>
                  <h4 className="font-semibold text-gray-800 mb-3 group-hover:text-teal-600 transition-colors line-clamp-3">
                    {conf.title}
                  </h4>
                  <p className="text-gray-600 text-sm mb-1">{conf.location}</p>
                  <p className="text-gray-500 text-sm">{conf.organizer}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Publications;