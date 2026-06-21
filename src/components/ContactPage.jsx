import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Clock, Send, ArrowRight } from 'lucide-react';

export default function ContactPage() {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    phone: '',
    service: 'web-dev',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setTimeout(() => {
      setIsSubmitted(true);
      setFormState({ name: '', email: '', phone: '', service: 'web-dev', message: '' });
    }, 800);
  };

  const handleChange = (e) => {
    setFormState({ ...formState, [e.target.name]: e.target.value });
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="relative w-full pt-32 pb-24 md:pt-40 md:pb-32 overflow-hidden bg-[#050811]"
    >
      <div className="max-w-6xl mx-auto px-6 sm:px-8 relative z-10">
        
        {/* Page Header */}
        <motion.div 
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: false, amount: 0.15 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-start text-left space-y-6 mb-16 md:mb-20 max-w-3xl"
        >
          <span className="text-[10px] font-black uppercase tracking-[0.25em] text-white bg-slate-900/40 border border-white/20 px-3.5 py-1.5 rounded-full select-none shadow-[0_0_15px_rgba(255,255,255,0.08)] animate-pulse-glow">
            Contact Us
          </span>
          
          <h1 className="text-4xl sm:text-6xl font-black uppercase tracking-tight text-white leading-[0.95] select-none">
            Let's Build Something <br />
            Great Together
          </h1>
          
          <p className="text-sm font-medium text-slate-400 max-w-xl leading-relaxed">
            Have a project in mind or want to automate your business workflows? Drop us a message, and our team will get back to you within 24 hours.
          </p>
        </motion.div>

        {/* Form and Info Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Side: Contact Form (7 cols) */}
          <motion.div 
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.15 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 w-full"
          >
            <div className="p-8 md:p-10 rounded-2xl bg-slate-900/40 border border-slate-800/80 shadow-[0_8px_30px_rgba(0,0,0,0.2)]"
              style={{
                boxShadow: 'inset 1px 1px 3px rgba(255, 255, 255, 0.02)'
              }}
            >
              {isSubmitted ? (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-12 flex flex-col items-center justify-center text-center space-y-4"
                >
                  <div className="w-12 h-12 rounded-full border border-white bg-slate-900/40 text-white flex items-center justify-center shadow-[inset_1px_1px_2px_rgba(255,255,255,0.05),0_0_15px_rgba(255,255,255,0.1)] animate-bounce">
                    <Send size={20} />
                  </div>
                  <h3 className="text-lg font-bold text-white">Message Sent Successfully!</h3>
                  <p className="text-xs font-medium text-slate-400 max-w-sm">
                    Thank you for reaching out. We have received your query and will contact you shortly.
                  </p>
                  <button 
                    onClick={() => setIsSubmitted(false)}
                    className="text-xs font-black uppercase tracking-[0.2em] text-white hover:text-slate-200 underline pt-4 cursor-pointer"
                  >
                    Send Another Message
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  
                  {/* Name Input */}
                  <div className="flex flex-col items-start space-y-2 text-left">
                    <label htmlFor="name" className="text-[10px] font-black uppercase tracking-[0.25em] text-slate-500">Full Name</label>
                    <input 
                      type="text" 
                      id="name"
                      name="name"
                      value={formState.name}
                      onChange={handleChange}
                      placeholder="e.g. John Doe"
                      className="w-full px-4 py-3.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white placeholder-slate-655 focus:outline-none focus:border-white/20 transition-colors"
                      required
                    />
                  </div>

                  {/* Contact Row (Email and Phone) */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {/* Email Input */}
                    <div className="flex flex-col items-start space-y-2 text-left">
                      <label htmlFor="email" className="text-[10px] font-black uppercase tracking-[0.25em] text-slate-500">Email Address</label>
                      <input 
                        type="email" 
                        id="email"
                        name="email"
                        value={formState.email}
                        onChange={handleChange}
                        placeholder="john@example.com"
                        className="w-full px-4 py-3.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white placeholder-slate-655 focus:outline-none focus:border-white/20 transition-colors"
                        required
                      />
                    </div>

                    {/* Phone Input */}
                    <div className="flex flex-col items-start space-y-2 text-left">
                      <label htmlFor="phone" className="text-[10px] font-black uppercase tracking-[0.25em] text-slate-500">Phone Number</label>
                      <input 
                        type="tel" 
                        id="phone"
                        name="phone"
                        value={formState.phone}
                        onChange={handleChange}
                        placeholder="+91 XXXXX XXXXX"
                        className="w-full px-4 py-3.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white placeholder-slate-655 focus:outline-none focus:border-white/20 transition-colors"
                      />
                    </div>
                  </div>

                  {/* Service Dropdown */}
                  <div className="flex flex-col items-start space-y-2 text-left">
                    <label htmlFor="service" className="text-[10px] font-black uppercase tracking-[0.25em] text-slate-500">What service do you need?</label>
                    <select 
                      id="service"
                      name="service"
                      value={formState.service}
                      onChange={handleChange}
                      className="w-full px-4 py-3.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white focus:outline-none focus:border-white/20 transition-colors cursor-pointer"
                    >
                      <option value="web-dev" className="bg-slate-950">Web Development</option>
                      <option value="mobile-dev" className="bg-slate-950">Mobile Engineering</option>
                      <option value="enterprise-software" className="bg-slate-950">Enterprise Software</option>
                      <option value="automation" className="bg-slate-950">AI & Automation</option>
                    </select>
                  </div>

                  {/* Message Textarea */}
                  <div className="flex flex-col items-start space-y-2 text-left">
                    <label htmlFor="message" className="text-[10px] font-black uppercase tracking-[0.25em] text-slate-500">Project Details</label>
                    <textarea 
                      id="message"
                      name="message"
                      value={formState.message}
                      onChange={handleChange}
                      rows={5}
                      placeholder="Tell us about your project, goals, or workflows..."
                      className="w-full px-4 py-3.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white placeholder-slate-655 focus:outline-none focus:border-white/20 transition-colors resize-none"
                      required
                    ></textarea>
                  </div>

                  {/* Submit Button */}
                  <button 
                    type="submit"
                    className="group w-full py-4 bg-white hover:bg-slate-200 text-slate-950 text-xs font-black uppercase tracking-[0.2em] rounded-xl flex items-center justify-center gap-2 transition-all duration-300 cursor-pointer shadow-[inset_1px_1px_2px_rgba(255,255,255,0.2)]"
                  >
                    <span>Send Message</span>
                    <ArrowRight size={14} className="transition-transform duration-300 group-hover:translate-x-1" />
                  </button>

                </form>
              )}
            </div>
          </motion.div>

          {/* Right Side: Contact Info (5 cols) */}
          <motion.div 
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.15 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex flex-col gap-6"
          >
            
            {/* Info Card */}
            <div className="p-8 rounded-2xl bg-slate-900/40 border border-slate-800/80 shadow-[0_8px_30px_rgba(0,0,0,0.2)] flex flex-col items-start gap-8"
              style={{
                boxShadow: 'inset 1px 1px 3px rgba(255, 255, 255, 0.02)'
              }}
            >
              <h3 className="text-xl font-bold tracking-tight text-white select-none border-b border-slate-800/80 w-full text-left pb-4">
                Office Information
              </h3>

              <div className="flex flex-col gap-6 w-full">
                
                {/* Email Address */}
                <div className="flex items-start gap-4 text-left">
                  <div className="w-10 h-10 rounded-xl border border-slate-700 bg-slate-800 text-white flex items-center justify-center shadow-[inset_1px_1px_2px_rgba(255,255,255,0.05)]">
                    <Mail size={18} strokeWidth={2.2} />
                  </div>
                  <div>
                    <span className="text-[10px] font-black uppercase tracking-wider text-slate-500 block mb-0.5">Email Address</span>
                    <a href="mailto:codenovai@codenovai.in" className="text-sm font-bold text-slate-350 hover:text-white transition-colors block">
                      codenovai@codenovai.in
                    </a>
                    <a href="mailto:ravi.codenovai@gmail.com" className="text-xs font-semibold text-slate-500 hover:text-white transition-colors block mt-0.5">
                      ravi.codenovai@gmail.com
                    </a>
                  </div>
                </div>

                {/* Phone Call */}
                <div className="flex items-start gap-4 text-left">
                  <div className="w-10 h-10 rounded-xl border border-slate-700 bg-slate-800 text-white flex items-center justify-center shadow-[inset_1px_1px_2px_rgba(255,255,255,0.05)]">
                    <Phone size={18} strokeWidth={2.2} />
                  </div>
                  <div>
                    <span className="text-[10px] font-black uppercase tracking-wider text-slate-500 block mb-0.5">Phone Call</span>
                    <a href="tel:+917050803582" className="text-sm font-bold text-slate-350 hover:text-white transition-colors block">
                      +91 70508 03582
                    </a>
                    <a href="tel:+918227021157" className="text-xs font-semibold text-slate-500 hover:text-white transition-colors block mt-0.5">
                      +91 82270 21157
                    </a>
                  </div>
                </div>

                {/* Location */}
                <div className="flex items-start gap-4 text-left">
                  <div className="w-10 h-10 rounded-xl border border-slate-700 bg-slate-800 text-white flex items-center justify-center shadow-[inset_1px_1px_2px_rgba(255,255,255,0.05)]">
                    <MapPin size={18} strokeWidth={2.2} />
                  </div>
                  <div>
                    <span className="text-[10px] font-black uppercase tracking-wider text-slate-500 block mb-0.5">Location</span>
                    <p className="text-sm font-bold text-slate-350 leading-relaxed">
                      Plot no. A, 40, Block A, <br />
                      Industrial Area, Sector 62, <br />
                      Electronic City Noida, Uttar Pradesh 201309
                    </p>
                  </div>
                </div>

                {/* Business Hours */}
                <div className="flex items-start gap-4 text-left">
                  <div className="w-10 h-10 rounded-xl border border-slate-700 bg-slate-800 text-white flex items-center justify-center shadow-[inset_1px_1px_2px_rgba(255,255,255,0.05)]">
                    <Clock size={18} strokeWidth={2.2} />
                  </div>
                  <div>
                    <span className="text-[10px] font-black uppercase tracking-wider text-slate-500 block mb-0.5">Office Hours</span>
                    <p className="text-sm font-bold text-slate-350">
                      Mon - Fri: 9:00 AM - 6:00 PM <br />
                      <span className="text-xs text-slate-500 font-medium">Closed on Weekends</span>
                    </p>
                  </div>
                </div>

              </div>
            </div>

          </motion.div>

        </div>

        {/* Bottom Map Section (Google Maps embed for Sector 62 Noida) */}
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.15 }}
          transition={{ duration: 0.8 }}
          className="mt-16 w-full h-[400px] rounded-2xl overflow-hidden border border-slate-800/80 bg-slate-900/40 shadow-[0_8px_30px_rgba(0,0,0,0.4)]"
          style={{
            boxShadow: 'inset 1px 1px 3px rgba(255, 255, 255, 0.02)'
          }}
        >
          <iframe 
            src="https://maps.google.com/maps?q=Plot%20no.%20A,%2040,%20Block%20A,%20Industrial%20Area,%20Sector%2062,%20Electronic%20City%20Noida,%20Uttar%20Pradesh%20201309&t=&z=15&ie=UTF8&iwloc=&output=embed" 
            width="100%" 
            height="100%" 
            style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg) brightness(85%) contrast(100%)' }} 
            allowFullScreen="" 
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade"
            title="Google Map Location"
          ></iframe>
        </motion.div>

      </div>
    </motion.div>
  );
}
