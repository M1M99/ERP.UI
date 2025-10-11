import { Mail, Phone, MapPin, Send, Clock, Globe } from 'lucide-react';
import Switch from '../helpers/SwitchButton'
import { useContext, useRef, useState } from 'react';
import { context } from './../context/AppContext';
import axios from 'axios';

function ContactPage() {
  const { theme, setTheme } = useContext(context);
  const [loading, setLoading] = useState(false)
  const formRef = useRef(null);
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData(e.currentTarget);

    try {
      const res = await axios.post("http://localhost:8000/api/contact/", formData);
      alert(res.data.detail);
      formRef.current?.reset();

    } catch (err) {
      alert("Something went wrong!");
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className={`min-h-screen transition-colors duration-300 ${theme === 'dark'
      ? 'bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900'
      : 'bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100'
      }`}>
      <div className="container mx-auto px-4 py-20">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 relative">
            <div className="absolute top-0 right-0 md:right-8">
              <Switch toggle={theme === 'dark'} setToggle={() => setTheme(theme === 'dark' ? 'light' : 'dark')} />
            </div>

            <div className="inline-flex items-center gap-2 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 px-4 py-2 rounded-full mb-6 font-semibold text-sm">
              <Mail className="w-4 h-4" />
              Get In Touch
            </div>

            <h1 className={`text-5xl md:text-6xl font-bold mb-6 ${theme === 'dark' ? 'text-white' : 'text-slate-900'
              }`}>
              Let's Start a Conversation
            </h1>

            <p className={`text-xl max-w-2xl mx-auto ${theme === 'dark' ? 'text-slate-300' : 'text-slate-600'
              }`}>
              Have a question or want to work together? We'd love to hear from you.
            </p>
          </div>

          <div className="grid lg:grid-cols-5 gap-8 mb-12">
            <div className="lg:col-span-2 space-y-6">
              <div className={`rounded-2xl shadow-xl p-8 backdrop-blur-sm border transition-all duration-300 hover:shadow-2xl ${theme === 'dark'
                ? 'bg-slate-800/80 border-slate-700'
                : 'bg-white/80 border-slate-200'
                }`}>
                <h2 className={`text-2xl font-bold mb-8 ${theme === 'dark' ? 'text-white' : 'text-slate-900'
                  }`}>
                  Contact Information
                </h2>

                <div className="space-y-8">
                  <div className="group">
                    <div className="flex items-start gap-5">
                      <div className="flex-shrink-0 w-14 h-14 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                        <Mail className="w-6 h-6 text-white" />
                      </div>
                      <div className="flex-1">
                        <h3 className={`font-semibold mb-2 ${theme === 'dark' ? 'text-slate-200' : 'text-slate-900'
                          }`}>
                          Email
                        </h3>
                        <a
                          href="mailto:hellomars0007@gmail.com"
                          className={`text-sm transition-colors ${theme === 'dark'
                            ? 'text-slate-400 hover:text-blue-400'
                            : 'text-slate-600 hover:text-blue-600'
                            }`}
                        >
                          hellomars0007@gmail.com
                        </a>
                      </div>
                    </div>
                  </div>

                  <div className="group">
                    <div className="flex items-start gap-5">
                      <div className="flex-shrink-0 w-14 h-14 rounded-xl bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                        <Phone className="w-6 h-6 text-white" />
                      </div>
                      <div className="flex-1">
                        <h3 className={`font-semibold mb-2 ${theme === 'dark' ? 'text-slate-200' : 'text-slate-900'
                          }`}>
                          Phone
                        </h3>
                        <a
                          href="tel:+994551234567"
                          className={`text-sm transition-colors ${theme === 'dark'
                            ? 'text-slate-400 hover:text-green-400'
                            : 'text-slate-600 hover:text-green-600'
                            }`}
                        >
                          +994 (55) 123-4567
                        </a>
                      </div>
                    </div>
                  </div>

                  <div className="group">
                    <div className="flex items-start gap-5">
                      <div className="flex-shrink-0 w-14 h-14 rounded-xl bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                        <MapPin className="w-6 h-6 text-white" />
                      </div>
                      <div className="flex-1">
                        <h3 className={`font-semibold mb-2 ${theme === 'dark' ? 'text-slate-200' : 'text-slate-900'
                          }`}>
                          Address
                        </h3>
                        <p className={`text-sm ${theme === 'dark' ? 'text-slate-400' : 'text-slate-600'
                          }`}>
                          Business Street<br />
                          San Francisco, CA 94102
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className={`rounded-2xl shadow-xl p-6 backdrop-blur-sm border ${theme === 'dark'
                ? 'bg-gradient-to-br from-blue-900/40 to-slate-800/40 border-blue-800/50'
                : 'bg-gradient-to-br from-blue-50 to-white border-blue-100'
                }`}>
                <div className="flex items-start gap-4">
                  <Clock className={`w-5 h-5 mt-0.5 ${theme === 'dark' ? 'text-blue-400' : 'text-blue-600'
                    }`} />
                  <div className='flex flex-col flex-1'>
                    <h3 className={`font-semibold mb-1  ${theme === 'dark' ? 'text-white' : 'text-slate-900'
                      }`}>
                      Business Hours
                    </h3>
                    <p className={`text-sm ${theme === 'dark' ? 'text-slate-300' : 'text-slate-600'
                      }`}>
                      Monday - Friday: 9:00 AM - 6:00 PM<br />
                      Saturday: 10:00 AM - 4:00 PM<br />
                      Sunday: Closed
                    </p>
                  </div>
                </div>
              </div>

              <div className={`rounded-2xl shadow-xl p-6 backdrop-blur-sm border ${theme === 'dark'
                ? 'bg-gradient-to-br from-emerald-900/40 to-slate-800/40 border-emerald-800/50'
                : 'bg-gradient-to-br from-emerald-50 to-white border-emerald-100'
                }`}>
                <div className="flex items-start gap-4">
                  <Globe className={`w-5 h-5 mt-0.5 ${theme === 'dark' ? 'text-emerald-400' : 'text-emerald-600'
                    }`} />
                  <div>
                    <h3 className={`font-semibold mb-1 ${theme === 'dark' ? 'text-white' : 'text-slate-900'
                      }`}>
                      Global Reach
                    </h3>
                    <p className={`text-sm ${theme === 'dark' ? 'text-slate-300' : 'text-slate-600'
                      }`}>
                      We serve clients worldwide with offices in North America, Europe, and Asia.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-3">
              <div className={`rounded-2xl shadow-xl p-8 md:p-10 backdrop-blur-sm border transition-all duration-300 ${theme === 'dark'
                ? 'bg-slate-800/80 border-slate-700'
                : 'bg-white/80 border-slate-200'
                }`}>
                <div className="mb-8">
                  <h2 className={`text-2xl font-bold mb-2 ${theme === 'dark' ? 'text-white' : 'text-slate-900'
                    }`}>
                    Send Us a Message
                  </h2>
                  <p className={`text-sm ${theme === 'dark' ? 'text-slate-400' : 'text-slate-600'
                    }`}>
                    Fill out the form below and we'll get back to you within 24 hours.
                  </p>
                </div>

                <form ref={formRef} className="space-y-6" onSubmit={handleSubmit}>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label
                        htmlFor="name"
                        className={`block text-sm font-semibold mb-2 ${theme === 'dark' ? 'text-slate-200' : 'text-slate-700'
                          }`}
                      >
                        Full Name *
                      </label>
                      <input
                        type="text"
                        id="name"
                        required
                        name="full_name"
                        className={`w-full px-4 py-3.5 rounded-xl border-2 focus:ring-2 focus:ring-blue-500 outline-none transition-all ${theme === 'dark'
                          ? 'bg-slate-700/50 border-slate-600 text-white placeholder-slate-400 focus:border-blue-500'
                          : 'bg-white border-slate-300 text-slate-900 placeholder-slate-400 focus:border-blue-500'
                          }`}
                        placeholder="John Doe"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="email"
                        className={`block text-sm font-semibold mb-2 ${theme === 'dark' ? 'text-slate-200' : 'text-slate-700'
                          }`}
                      >
                        Email Address *
                      </label>
                      <input
                        type="email"
                        id="email"
                        required
                        name='email'
                        className={`w-full px-4 py-3.5 rounded-xl border-2 focus:ring-2 focus:ring-blue-500 outline-none transition-all ${theme === 'dark'
                          ? 'bg-slate-700/50 border-slate-600 text-white placeholder-slate-400 focus:border-blue-500'
                          : 'bg-white border-slate-300 text-slate-900 placeholder-slate-400 focus:border-blue-500'
                          }`}
                        placeholder="john@example.com"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="phone"
                      className={`block text-sm font-semibold mb-2 ${theme === 'dark' ? 'text-slate-200' : 'text-slate-700'
                        }`}
                    >
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      className={`w-full px-4 py-3.5 rounded-xl border-2 focus:ring-2 focus:ring-blue-500 outline-none transition-all ${theme === 'dark'
                        ? 'bg-slate-700/50 border-slate-600 text-white placeholder-slate-400 focus:border-blue-500'
                        : 'bg-white border-slate-300 text-slate-900 placeholder-slate-400 focus:border-blue-500'
                        }`}
                      placeholder="+1 (555) 123-4567"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="subject"
                      className={`block text-sm font-semibold mb-2 ${theme === 'dark' ? 'text-slate-200' : 'text-slate-700'
                        }`}
                    >
                      Subject *
                    </label>
                    <input
                      type="text"
                      id="subject"
                      required
                      name="subject"
                      className={`w-full px-4 py-3.5 rounded-xl border-2 focus:ring-2 focus:ring-blue-500 outline-none transition-all ${theme === 'dark'
                        ? 'bg-slate-700/50 border-slate-600 text-white placeholder-slate-400 focus:border-blue-500'
                        : 'bg-white border-slate-300 text-slate-900 placeholder-slate-400 focus:border-blue-500'
                        }`}
                      placeholder="How can we help you?"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className={`block text-sm font-semibold mb-2 ${theme === 'dark' ? 'text-slate-200' : 'text-slate-700'
                        }`}
                    >
                      Message *
                    </label>
                    <textarea
                      id="message"
                      rows={6}
                      name="message"
                      required
                      className={`w-full px-4 py-3.5 rounded-xl border-2 focus:ring-2 focus:ring-blue-500 outline-none transition-all resize-none ${theme === 'dark'
                        ? 'bg-slate-700/50 border-slate-600 text-white placeholder-slate-400 focus:border-blue-500'
                        : 'bg-white border-slate-300 text-slate-900 placeholder-slate-400 focus:border-blue-500'
                        }`}
                      placeholder="Tell us more about your inquiry..."
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="group w-full bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white font-semibold py-4 px-6 rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-0.5 flex items-center justify-center gap-2"
                  >
                    {loading ? (
                      <>
                        <Send className="w-5 h-5 animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        Send Message
                      </>
                    )}
                  </button>

                  <p className={`text-xs text-center ${theme === 'dark' ? 'text-slate-400' : 'text-slate-500'
                    }`}>
                    By submitting this form, you agree to our privacy policy and terms of service.
                  </p>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ContactPage;
