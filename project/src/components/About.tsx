import { User, Briefcase, Calendar, Award } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-gray-800 mb-4 text-center">About Me</h2>
          <div className="w-20 h-1 bg-teal-600 mx-auto mb-12"></div>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div className="bg-gradient-to-br from-teal-50 to-teal-100/50 p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-teal-600 rounded-lg flex items-center justify-center mr-4">
                  <Briefcase className="text-white" size={24} />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800">Current Position</h3>
                  <p className="text-gray-600">Assistant Professor</p>
                </div>
              </div>
              <p className="text-gray-600 text-sm">
                Master in Computer Application Department
              </p>
            </div>

            <div className="bg-gradient-to-br from-teal-50 to-teal-100/50 p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-teal-600 rounded-lg flex items-center justify-center mr-4">
                  <Calendar className="text-white" size={24} />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800">Experience at Acharya</h3>
                  <p className="text-gray-600">2 Years 4 Months</p>
                </div>
              </div>
              <p className="text-gray-600 text-sm">
                Since June 2023
              </p>
            </div>

            <div className="bg-gradient-to-br from-teal-50 to-teal-100/50 p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-teal-600 rounded-lg flex items-center justify-center mr-4">
                  <Award className="text-white" size={24} />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800">Professional Memberships</h3>
                  <p className="text-gray-600">Lifetime Member</p>
                </div>
              </div>
              <p className="text-gray-600 text-sm">
                IFERP & IAENG
              </p>
            </div>

            <div className="bg-gradient-to-br from-teal-50 to-teal-100/50 p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-teal-600 rounded-lg flex items-center justify-center mr-4">
                  <User className="text-white" size={24} />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800">Total Experience</h3>
                  <p className="text-gray-600">7+ Years</p>
                </div>
              </div>
              <p className="text-gray-600 text-sm">
                Teaching & Research
              </p>
            </div>
          </div>

          <div className="prose max-w-none">
            <p className="text-gray-600 leading-relaxed mb-4">
              I am an Assistant Professor at Acharya Institute of Technology with a passion for teaching and research in computer applications. My expertise spans across Machine Learning, Data Science, Cloud Computing, Artificial Intelligence, and Internet of Things.
            </p>
            <p className="text-gray-600 leading-relaxed">
              With over 7 years of academic experience, I have contributed to various research publications in international journals and actively participated in numerous conferences and faculty development programs. I am committed to bridging the gap between theoretical knowledge and practical industry applications, preparing students for the dynamic technology landscape.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;