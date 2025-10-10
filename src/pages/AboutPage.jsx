import { Target, Lightbulb, Rocket, CheckCircle2, Cloud, BarChart3, Headphones, Settings } from 'lucide-react';
import { useContext } from 'react';
import { context } from '../context/AppContext';

const AboutPage = () => {
  const { theme } = useContext(context)
  return (
    <div className={`min-h-screen bg-gradient-to-br ${theme == 'dark' ? 'from-gray-800 to-gray-950' : ' from-slate-50 via-blue-50 to-slate-100'}`}>

      <div className="container mx-auto px-4 py-16">
        <div className="max-w-6xl mx-auto">
          <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12 mb-12 border border-slate-200">
            <div className="flex items-start gap-4 mb-6">
              <div className="bg-blue-100 p-3 rounded-xl">
                <Settings className="w-8 h-8 text-blue-600" />
              </div>
              <div>
                <h2 className="text-3xl font-bold text-slate-900 mb-4">Who We Are</h2>
                <p className="text-lg text-slate-700 leading-relaxed">
                  At <span className="font-bold text-blue-600">Your Company Name</span>, we provide intelligent, scalable, and user-friendly
                  <span className="font-semibold"> ERP (Enterprise Resource Planning)</span> solutions designed to streamline operations and help businesses grow efficiently.
                </p>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-3xl shadow-lg p-8 border border-blue-100 hover:shadow-xl transition-shadow">
              <div className="bg-white w-14 h-14 rounded-2xl flex items-center justify-center mb-6 shadow-md">
                <Target className="w-7 h-7 text-blue-600" />
              </div>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">Our Vision</h2>
              <p className="text-slate-700 leading-relaxed">
                To empower organizations of all sizes to manage their resources effectively, make smarter decisions,
                and achieve sustainable growth through technology.
              </p>
            </div>

            <div className="bg-gradient-to-br from-slate-50 to-blue-50 rounded-3xl shadow-lg p-8 border border-slate-200 hover:shadow-xl transition-shadow">
              <div className="bg-white w-14 h-14 rounded-2xl flex items-center justify-center mb-6 shadow-md">
                <Lightbulb className="w-7 h-7 text-amber-500" />
              </div>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">Our Mission</h2>
              <p className="text-slate-700 leading-relaxed">
                To simplify complex business processes through innovative ERP solutions, backed by expert support,
                real-time analytics, and a commitment to customer success.
              </p>
            </div>
          </div>

          <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12 border border-slate-200 mb-12">
            <h2 className="text-3xl font-bold text-slate-900 mb-8 text-center">Why Choose Us?</h2>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="flex items-start gap-4 p-6 rounded-2xl bg-gradient-to-br from-green-50 to-emerald-50 border border-green-100 hover:shadow-lg transition-shadow">
                <div className="bg-green-500 p-2 rounded-lg flex-shrink-0">
                  <CheckCircle2 className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-slate-900 mb-1">Modular & Scalable Architecture</h3>
                  <p className="text-slate-600 text-sm">Flexible system that grows with your business needs</p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-6 rounded-2xl bg-gradient-to-br from-blue-50 to-cyan-50 border border-blue-100 hover:shadow-lg transition-shadow">
                <div className="bg-blue-500 p-2 rounded-lg flex-shrink-0">
                  <Cloud className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-slate-900 mb-1">Cloud-Based or On-Premise</h3>
                  <p className="text-slate-600 text-sm">Deploy the way that works best for your organization</p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-6 rounded-2xl bg-gradient-to-br from-purple-50 to-pink-50 border border-purple-100 hover:shadow-lg transition-shadow">
                <div className="bg-purple-500 p-2 rounded-lg flex-shrink-0">
                  <BarChart3 className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-slate-900 mb-1">Real-Time Data & Insights</h3>
                  <p className="text-slate-600 text-sm">Make informed decisions with live business analytics</p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-6 rounded-2xl bg-gradient-to-br from-amber-50 to-orange-50 border border-amber-100 hover:shadow-lg transition-shadow">
                <div className="bg-amber-500 p-2 rounded-lg flex-shrink-0">
                  <Headphones className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-slate-900 mb-1">Dedicated Support Services</h3>
                  <p className="text-slate-600 text-sm">Expert assistance and comprehensive onboarding</p>
                </div>
              </div>

              <div className="md:col-span-2 flex items-start gap-4 p-6 rounded-2xl bg-gradient-to-br from-slate-50 to-blue-50 border border-slate-200 hover:shadow-lg transition-shadow">
                <div className="bg-slate-700 p-2 rounded-lg flex-shrink-0">
                  <Settings className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-slate-900 mb-1">100% Tailored to Your Business</h3>
                  <p className="text-slate-600 text-sm">Customized solutions that perfectly match your unique operational requirements and workflows</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-3xl shadow-2xl p-12 text-center text-white">
            <h2 className="text-3xl font-bold mb-4">Ready to Transform Your Business?</h2>
            <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
              Let's discuss how our ERP solutions can streamline your operations and drive growth
            </p>
            <a
              href="/contact"
              className="inline-flex items-center gap-2 bg-white text-blue-600 font-semibold px-8 py-4 rounded-xl hover:bg-blue-50 transition-all duration-200 shadow-lg hover:shadow-xl hover:-translate-y-0.5"
            >
              <Rocket className="w-5 h-5" />
              Contact Us Today
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
