import { Mail, MapPin, Building2, Phone } from 'lucide-react';

const Contact = () => {
  return (
    <section id="contact" className="py-20 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-gray-800 mb-4 text-center">Get in Touch</h2>
          <div className="w-20 h-1 bg-teal-600 mx-auto mb-6"></div>
          <p className="text-gray-600 text-center mb-12">
            Feel free to reach out for research collaboration, academic inquiries, or professional discussions.
          </p>

          <div className="grid md:grid-cols-2 gap-6 mb-12">
            <div className="bg-white rounded-xl p-6 shadow-sm hover:shadow-lg transition-all duration-300 group">
              <div className="flex items-start">
                <div className="w-12 h-12 bg-gradient-to-br from-teal-500 to-teal-600 rounded-lg flex items-center justify-center mr-4 group-hover:scale-110 transition-transform">
                  <Mail className="text-white" size={24} />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800 mb-2">Email</h3>
                  <a
                    href="mailto:sheela@acharya.ac.in"
                    className="text-teal-600 hover:text-teal-700 transition-colors"
                  >
                    sheela@acharya.ac.in
                  </a>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-sm hover:shadow-lg transition-all duration-300 group">
              <div className="flex items-start">
                <div className="w-12 h-12 bg-gradient-to-br from-teal-500 to-teal-600 rounded-lg flex items-center justify-center mr-4 group-hover:scale-110 transition-transform">
                  <Building2 className="text-white" size={24} />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800 mb-2">Department</h3>
                  <p className="text-gray-600">Master in Computer Application</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-sm hover:shadow-lg transition-all duration-300 group md:col-span-2">
              <div className="flex items-start">
                <div className="w-12 h-12 bg-gradient-to-br from-teal-500 to-teal-600 rounded-lg flex items-center justify-center mr-4 group-hover:scale-110 transition-transform">
                  <MapPin className="text-white" size={24} />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800 mb-2">Institution</h3>
                  <p className="text-gray-600">
                    Acharya Institute of Technology<br />
                    Bangalore, Karnataka, India
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-teal-600 to-teal-700 rounded-2xl p-8 text-white shadow-xl text-center">
            <h3 className="text-2xl font-bold mb-4">Research Collaboration</h3>
            <p className="text-white/90 leading-relaxed mb-6 max-w-2xl mx-auto">
              I am always interested in discussing research opportunities, collaborations in Machine Learning,
              Data Science, Cloud Computing, and IoT. Whether you're a student, fellow researcher, or industry
              professional, feel free to connect!
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <span className="px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full text-sm">
                Research Guidance
              </span>
              <span className="px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full text-sm">
                Academic Collaboration
              </span>
              <span className="px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full text-sm">
                Industry Projects
              </span>
              <span className="px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full text-sm">
                Guest Lectures
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;