import React, { useState } from 'react';
import { MapPin, Phone, Mail, Send, Globe, Clock, Linkedin, Instagram, Building2, Navigation } from 'lucide-react';
import { motion } from 'framer-motion';
import AIImage from './AIImage';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    interestedIn: '',
    message: ''
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  // Validation functions
  const validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const validatePhone = (phone: string): boolean => {
    // Accepts formats: +91..., 91..., 0..., or 10-digit numbers
    const phoneRegex = /^(\+91|91|0)?[6-9]\d{9}$/;
    const cleaned = phone.replace(/[\s-]/g, '');
    return phoneRegex.test(cleaned);
  };

  const sanitizeInput = (input: string): string => {
    return input.trim().replace(/[<>]/g, '');
  };

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    // Name validation
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    } else if (formData.name.trim().length < 2) {
      newErrors.name = 'Name must be at least 2 characters';
    }

    // Phone validation
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!validatePhone(formData.phone)) {
      newErrors.phone = 'Please enter a valid phone number';
    }

    // Email validation
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!validateEmail(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    // Interested In validation
    if (!formData.interestedIn) {
      newErrors.interestedIn = 'Please select an option';
    }

    // Message validation
    if (!formData.message.trim()) {
      newErrors.message = 'Message is required';
    } else if (formData.message.trim().length < 10) {
      newErrors.message = 'Message must be at least 10 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    const sanitized = name === 'email' || name === 'phone' ? value : sanitizeInput(value);
    setFormData(prev => ({ ...prev, [name]: sanitized }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      // TODO: Replace with actual API endpoint
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setSubmitStatus('success');
        setFormData({
          name: '',
          phone: '',
          email: '',
          interestedIn: '',
          message: ''
        });
        // Reset form after 3 seconds
        setTimeout(() => setSubmitStatus('idle'), 3000);
      } else {
        setSubmitStatus('error');
      }
    } catch (error) {
      console.error('Form submission error:', error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="w-full bg-surface overflow-x-hidden">
      
      {/* Hero Section */}
      <section className="relative min-h-[50vh] sm:min-h-[60vh] flex items-center justify-center overflow-hidden bg-stone-900">
        <div className="absolute inset-0 z-0 opacity-50">
          <AIImage 
            prompt="Aerial view of industrial port logistics, shipping containers, cargo ship, global trade, blue ocean, high quality"
            alt="Global Logistics"
            className="w-full h-full object-cover"
            aspectRatio="16:9"
          />
        </div>
        <div className="absolute inset-0 z-0 bg-gradient-to-t from-stone-900 via-stone-900/60 to-black/40" />
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-16 sm:pt-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="px-4 py-1.5 bg-accent text-white text-xs font-bold uppercase tracking-widest rounded-full shadow-lg shadow-accent/20 mb-6 inline-block">
              24/7 Support
            </span>
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-heading font-extrabold text-white leading-tight mb-4 sm:mb-6 drop-shadow-2xl">
              Let's <span className="text-accent">Connect</span>
            </h1>
            <p className="text-base sm:text-lg md:text-xl text-stone-200 max-w-2xl mx-auto font-light leading-relaxed drop-shadow-md">
              Whether you need a domestic shipment or a global export partner, we have the systems to deliver. Reach out today.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 md:py-20 -mt-16 sm:-mt-24 md:-mt-32 relative z-20">
        
        {/* Quick Contact Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 mb-8 sm:mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="bg-white p-6 rounded-2xl shadow-lg border border-stone-200 hover:shadow-xl transition-all group"
          >
            <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-accent group-hover:text-white transition-colors">
              <Phone className="w-6 h-6 text-accent group-hover:text-white" />
            </div>
            <h3 className="font-bold text-primary mb-2">Phone</h3>
            <a href="tel:+919542859859" className="text-stone-600 hover:text-primary transition-colors">+91 95428 59859</a>
            <p className="text-sm text-stone-500">040-45260725</p>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="bg-white p-6 rounded-2xl shadow-lg border border-stone-200 hover:shadow-xl transition-all group"
          >
            <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-accent group-hover:text-white transition-colors">
              <Mail className="w-6 h-6 text-accent group-hover:text-white" />
            </div>
            <h3 className="font-bold text-primary mb-2">Email</h3>
            <a href="mailto:kakatiyacoirho@gmail.com" className="text-stone-600 hover:text-primary transition-colors break-all">kakatiyacoirho@gmail.com</a>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="bg-white p-6 rounded-2xl shadow-lg border border-stone-200 hover:shadow-xl transition-all group"
          >
            <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-accent group-hover:text-white transition-colors">
              <Clock className="w-6 h-6 text-accent group-hover:text-white" />
            </div>
            <h3 className="font-bold text-primary mb-2">Response Time</h3>
            <p className="text-stone-600">24-48 hours</p>
            <p className="text-sm text-stone-500">Monday - Saturday</p>
          </motion.div>
        </div>

        {/* Location Cards with Maps */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 mb-8 sm:mb-12">
          {/* Factory Location */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-white rounded-3xl shadow-xl border border-stone-200 overflow-hidden"
          >
            <div className="relative h-48 sm:h-56 md:h-64 bg-stone-100">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3820.5!2d81.1!3d16.7!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTbCsDQyJzAwLjAiTiA4McKwMDYnMDAuMCJF!5e0!3m2!1sen!2sin!4v1234567890123!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full"
              />
              <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full shadow-lg">
                <div className="flex items-center gap-2">
                  <Building2 className="w-4 h-4 text-primary" />
                  <span className="text-sm font-bold text-primary">Factory</span>
                </div>
              </div>
            </div>
            <div className="p-8">
              <h3 className="text-2xl font-bold text-primary mb-4 flex items-center gap-3">
                <MapPin className="w-6 h-6 text-accent" />
                Factory & Registered Office
              </h3>
              <p className="text-stone-600 leading-relaxed mb-4">
                R5 No. 31/1, Main Road,<br/>
                Vijayrai Village, Pedavegi Mandal,<br/>
                Eluru District, Andhra Pradesh – 534475
              </p>
              <a
                href="https://maps.google.com/?q=Vijayrai+Village,+Pedavegi+Mandal,+Eluru+District,+Andhra+Pradesh"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-accent font-bold hover:gap-3 transition-all text-sm"
              >
                <Navigation className="w-4 h-4" />
                Get Directions
              </a>
            </div>
          </motion.div>

          {/* Regional Office Location */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-white rounded-3xl shadow-xl border border-stone-200 overflow-hidden"
          >
            <div className="relative h-48 sm:h-56 md:h-64 bg-stone-100">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3806.5!2d78.4!3d17.5!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTfCsDMwJzAwLjAiTiA3OMKwMjQnMDAuMCJF!5e0!3m2!1sen!2sin!4v1234567890124!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full"
              />
              <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full shadow-lg">
                <div className="flex items-center gap-2">
                  <Building2 className="w-4 h-4 text-primary" />
                  <span className="text-sm font-bold text-primary">Regional Office</span>
                </div>
              </div>
            </div>
            <div className="p-8">
              <h3 className="text-2xl font-bold text-primary mb-4 flex items-center gap-3">
                <MapPin className="w-6 h-6 text-accent" />
                Regional Office
              </h3>
              <p className="text-stone-600 leading-relaxed mb-4">
                Flat No. 205, Sumo's Sri Sai Residency,<br/>
                Nizampet Village, Near HP Petrol Pump,<br/>
                Kukatpally, Hyderabad – 500090
              </p>
              <a
                href="https://maps.google.com/?q=Nizampet+Village,+Kukatpally,+Hyderabad"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-accent font-bold hover:gap-3 transition-all text-sm"
              >
                <Navigation className="w-4 h-4" />
                Get Directions
              </a>
            </div>
          </motion.div>
        </div>

        {/* Contact Form and Info Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
          
          {/* Contact Info Card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-gradient-to-br from-primary via-primary to-primary/90 p-8 sm:p-12 md:p-16 text-white rounded-2xl md:rounded-3xl shadow-2xl relative overflow-hidden"
          >
            {/* Decor */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-accent/20 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2 pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-x-1/2 translate-y-1/2 pointer-events-none" />
            
            <div className="relative z-10">
              <h2 className="text-2xl sm:text-3xl font-bold mb-6 sm:mb-8 md:mb-10">Get in Touch</h2>
              
              <div className="space-y-8 mb-10">
                <div className="flex gap-6">
                  <div className="w-14 h-14 bg-white/10 backdrop-blur-sm rounded-xl flex items-center justify-center shrink-0 border border-white/20">
                    <Phone className="w-6 h-6 text-accent" />
                  </div>
                  <div>
                    <p className="text-stone-300 text-xs font-bold uppercase tracking-widest mb-2">Call Us</p>
                    <a href="tel:+919542859859" className="text-xl sm:text-2xl font-bold hover:text-accent transition-colors block">+91 95428 59859</a>
                    <a href="tel:04045260725" className="text-stone-300 hover:text-accent transition-colors">040-45260725</a>
                  </div>
                </div>
                
                <div className="flex gap-6">
                  <div className="w-14 h-14 bg-white/10 backdrop-blur-sm rounded-xl flex items-center justify-center shrink-0 border border-white/20">
                    <Mail className="w-6 h-6 text-accent" />
                  </div>
                  <div>
                    <p className="text-stone-300 text-xs font-bold uppercase tracking-widest mb-2">Email</p>
                    <a href="mailto:kakatiyacoirho@gmail.com" className="text-lg sm:text-xl font-bold hover:text-accent transition-colors break-all">kakatiyacoirho@gmail.com</a>
                  </div>
                </div>

                <div className="flex gap-6">
                  <div className="w-14 h-14 bg-white/10 backdrop-blur-sm rounded-xl flex items-center justify-center shrink-0 border border-white/20">
                    <Clock className="w-6 h-6 text-accent" />
                  </div>
                  <div>
                    <p className="text-stone-300 text-xs font-bold uppercase tracking-widest mb-2">Business Hours</p>
                    <p className="text-lg font-semibold">Monday - Saturday</p>
                    <p className="text-stone-300">9:00 AM - 6:00 PM IST</p>
                    <p className="text-sm text-stone-400 mt-1">Response within 24-48 hours</p>
                  </div>
                </div>
              </div>

              <div className="pt-8 border-t border-white/10">
                <p className="text-stone-300 text-sm mb-4 flex items-center gap-2">
                  <Globe className="w-5 h-5 text-accent" />
                  Exporting to China, SE Asia, Europe & Middle East
                </p>
                <div className="flex items-center gap-4">
                  <a 
                    href="https://www.linkedin.com/company/kakatiya-coir-industries" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="w-12 h-12 bg-white/10 backdrop-blur-sm rounded-xl flex items-center justify-center hover:bg-accent transition-colors border border-white/20"
                    aria-label="Visit our LinkedIn page"
                  >
                    <Linkedin className="w-6 h-6" />
                  </a>
                  <a 
                    href="https://www.instagram.com/kakatiyacoirindustries" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="w-12 h-12 bg-white/10 backdrop-blur-sm rounded-xl flex items-center justify-center hover:bg-accent transition-colors border border-white/20"
                    aria-label="Visit our Instagram page"
                  >
                    <Instagram className="w-6 h-6" />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Enhanced Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-white p-6 sm:p-8 md:p-12 lg:p-16 rounded-2xl md:rounded-3xl shadow-xl border border-stone-200"
          >
            <h2 className="text-2xl sm:text-3xl font-bold text-primary mb-2">Send an Enquiry</h2>
            <p className="text-stone-500 mb-6 sm:mb-8 text-sm sm:text-base">Fill out the form below and we'll get back to you within 24-48 hours.</p>
            
            <form className="space-y-6" onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm font-bold text-stone-700">Name *</label>
                  <input 
                    id="name"
                    name="name"
                    type="text" 
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 bg-stone-50 border rounded-xl focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition-all ${
                      errors.name ? 'border-red-300 focus:border-red-400 focus:ring-red-200' : 'border-stone-200'
                    }`}
                    placeholder="Your Name" 
                  />
                  {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name}</p>}
                </div>
                <div className="space-y-2">
                  <label htmlFor="phone" className="text-sm font-bold text-stone-700">Phone *</label>
                  <input 
                    id="phone"
                    name="phone"
                    type="tel" 
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 bg-stone-50 border rounded-xl focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition-all ${
                      errors.phone ? 'border-red-300 focus:border-red-400 focus:ring-red-200' : 'border-stone-200'
                    }`}
                    placeholder="+91..." 
                  />
                  {errors.phone && <p className="text-xs text-red-500 mt-1">{errors.phone}</p>}
                </div>
              </div>
              
              <div className="space-y-2">
                <label htmlFor="email" className="text-sm font-bold text-stone-700">Email *</label>
                <input 
                  id="email"
                  name="email"
                  type="email" 
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 bg-stone-50 border rounded-xl focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition-all ${
                    errors.email ? 'border-red-300 focus:border-red-400 focus:ring-red-200' : 'border-stone-200'
                  }`}
                  placeholder="you@company.com" 
                />
                {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email}</p>}
              </div>

              <div className="space-y-2">
                <label htmlFor="interestedIn" className="text-sm font-bold text-stone-700">Interested In *</label>
                <select 
                  id="interestedIn"
                  name="interestedIn"
                  required
                  value={formData.interestedIn}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 bg-stone-50 border rounded-xl focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition-all ${
                    errors.interestedIn ? 'border-red-300 focus:border-red-400 focus:ring-red-200' : 'border-stone-200'
                  }`}
                >
                  <option value="">Select an option</option>
                  <option value="Coir Fibre (Grade A)">Coir Fibre (Grade A)</option>
                  <option value="Cocopeat Blocks">Cocopeat Blocks</option>
                  <option value="Grow Bags">Grow Bags</option>
                  <option value="Coir Discs">Coir Discs</option>
                  <option value="Bulk Order / Export">Bulk Order / Export</option>
                  <option value="Other">Other</option>
                </select>
                {errors.interestedIn && <p className="text-xs text-red-500 mt-1">{errors.interestedIn}</p>}
              </div>

              <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-bold text-stone-700">Message *</label>
                <textarea 
                  id="message"
                  name="message"
                  rows={5} 
                  required
                  value={formData.message}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 bg-stone-50 border rounded-xl focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition-all resize-none ${
                    errors.message ? 'border-red-300 focus:border-red-400 focus:ring-red-200' : 'border-stone-200'
                  }`}
                  placeholder="Tell us about your requirements, quantity, shipping destination, and any other details..."
                ></textarea>
                {errors.message && <p className="text-xs text-red-500 mt-1">{errors.message}</p>}
              </div>

              {submitStatus === 'success' && (
                <div className="p-4 bg-green-50 border border-green-200 rounded-xl text-green-700 text-sm">
                  Thank you! Your message has been sent successfully. We'll get back to you within 24-48 hours.
                </div>
              )}

              {submitStatus === 'error' && (
                <div className="p-4 bg-red-50 border border-red-200 rounded-xl text-red-700 text-sm">
                  Sorry, there was an error sending your message. Please try again or contact us directly.
                </div>
              )}

              <button 
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-gradient-to-r from-primary to-primary/90 hover:from-accent hover:to-accent/90 text-white font-bold py-4 px-8 rounded-xl shadow-xl hover:shadow-2xl hover:scale-[1.02] transition-all flex items-center justify-center gap-3 group disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
              >
                {isSubmitting ? 'Sending...' : 'Send Message'}
                {!isSubmitting && <Send className="w-5 h-5 group-hover:translate-x-1 transition-transform" />}
              </button>
              
              <p className="text-xs text-stone-500 text-center">
                By submitting this form, you agree to our privacy policy and terms of service.
              </p>
            </form>
          </motion.div>
          
        </div>
      </div>
    </div>
  );
};

export default Contact;