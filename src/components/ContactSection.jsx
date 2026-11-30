import React, { useState } from 'react';
import { Phone, Mail, MessageSquare, Send, CheckCircle2, MapPin, Clock } from 'lucide-react';
import { designerProfile } from '../data/projectsData';

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    projectType: 'Modular Kitchen',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Create prefilled mailto link as fallback or simulate submission
    const subject = encodeURIComponent(`Interior Design Enquiry - ${formData.projectType} from ${formData.name}`);
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\nPhone: ${formData.phone}\nProject Type: ${formData.projectType}\n\nMessage:\n${formData.message}`
    );
    window.open(`mailto:${designerProfile.email}?subject=${subject}&body=${body}`, '_blank');
    setSubmitted(true);
  };

  const whatsappMessage = encodeURIComponent(
    `Hi Sowmiya, I would like to enquire about residential interior design / 3D visualization services.`
  );

  return (
    <section id="contact" className="py-24 bg-[#FAF8F5]">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="max-w-2xl mx-auto text-center mb-16 space-y-4">
          <span className="text-xs uppercase tracking-widest text-[#4A5D4E] font-medium block">
            Initiate a Conversation
          </span>
          <h2 className="font-serif text-4xl sm:text-5xl text-[#1C1917] leading-tight">
            Have a Space in Mind?
          </h2>
          <p className="text-base text-[#57534E] font-light leading-relaxed">
            Let's create something beautiful, functional, and uniquely yours. Whether you require modular kitchen execution, comprehensive 3D visualization, or turnkey residential consulting.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Direct Contact Cards & Quick Connect */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white p-8 rounded-xl border border-[#E7E3DC] shadow-sm space-y-6">
              <h3 className="font-serif text-2xl text-[#1C1917]">
                Direct Contacts
              </h3>
              <p className="text-sm text-[#78716C] font-light">
                Feel free to reach out directly via call, email, or instant WhatsApp consultation for design proposals and site discussions.
              </p>

              <div className="space-y-4 pt-2">
                {/* Phone */}
                <a
                  href={`tel:${designerProfile.phone}`}
                  className="flex items-center space-x-4 p-4 rounded-lg bg-[#FAF8F5] border border-[#E7E3DC] hover:border-[#4A5D4E] transition-all group"
                >
                  <div className="w-10 h-10 rounded-full bg-[#1C1917] text-[#FAF8F5] flex items-center justify-center group-hover:bg-[#4A5D4E] transition-colors">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[11px] uppercase tracking-wider text-[#78716C] block">
                      Phone Call
                    </span>
                    <span className="text-sm font-medium text-[#1C1917]">
                      +91 {designerProfile.phone}
                    </span>
                  </div>
                </a>

                {/* Email */}
                <a
                  href={`mailto:${designerProfile.email}`}
                  className="flex items-center space-x-4 p-4 rounded-lg bg-[#FAF8F5] border border-[#E7E3DC] hover:border-[#4A5D4E] transition-all group"
                >
                  <div className="w-10 h-10 rounded-full bg-[#1C1917] text-[#FAF8F5] flex items-center justify-center group-hover:bg-[#4A5D4E] transition-colors">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div className="overflow-hidden">
                    <span className="text-[11px] uppercase tracking-wider text-[#78716C] block">
                      Direct Email
                    </span>
                    <span className="text-sm font-medium text-[#1C1917] truncate block">
                      {designerProfile.email}
                    </span>
                  </div>
                </a>

                {/* WhatsApp Enquiry Button */}
                <a
                  href={`https://wa.me/${designerProfile.whatsappNumber}?text=${whatsappMessage}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-4 rounded-lg bg-[#25D366]/10 border border-[#25D366]/30 hover:bg-[#25D366] hover:text-white transition-all duration-300 group"
                >
                  <div className="flex items-center space-x-3">
                    <MessageSquare className="w-5 h-5 text-[#25D366] group-hover:text-white transition-colors" />
                    <div>
                      <span className="text-xs uppercase tracking-wider font-semibold block text-[#1C1917] group-hover:text-white">
                        Chat on WhatsApp
                      </span>
                      <span className="text-xs text-[#57534E] group-hover:text-white/90">
                        Instant response for queries
                      </span>
                    </div>
                  </div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#25D366] group-hover:text-white">
                    Send Message →
                  </span>
                </a>
              </div>

              {/* Location & Working Note */}
              <div className="pt-4 border-t border-[#F3EFEA] flex flex-col space-y-2 text-xs text-[#78716C]">
                <div className="flex items-center space-x-2">
                  <MapPin className="w-4 h-4 text-[#C26D53]" />
                  <span>Based in Chennai, India — Available for Local & Remote Projects</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Clock className="w-4 h-4 text-[#4A5D4E]" />
                  <span>Mon – Sat: 9:30 AM – 7:00 PM IST</span>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7">
            <div className="bg-white p-8 md:p-10 rounded-xl border border-[#E7E3DC] shadow-sm">
              <h3 className="font-serif text-2xl text-[#1C1917] mb-2">
                Send a Project Inquiry
              </h3>
              <p className="text-sm text-[#78716C] font-light mb-8">
                Share a few details about your property, requirements, or visualization timeline.
              </p>

              {submitted ? (
                <div className="py-12 text-center space-y-4">
                  <CheckCircle2 className="w-12 h-12 text-[#4A5D4E] mx-auto" />
                  <h4 className="font-serif text-2xl text-[#1C1917]">
                    Thank You for Reaching Out
                  </h4>
                  <p className="text-sm text-[#57534E] max-w-md mx-auto font-light">
                    Your inquiry details have been drafted. You can also message Sowmiya directly on WhatsApp for an expedited response.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="text-xs uppercase tracking-widest text-[#4A5D4E] font-medium underline cursor-pointer pt-2"
                  >
                    Submit another inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {/* Name */}
                    <div>
                      <label className="block text-xs uppercase tracking-wider text-[#57534E] font-medium mb-2">
                        Your Full Name *
                      </label>
                      <input
                        type="text"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="e.g. Anand Kumar"
                        className="w-full px-4 py-3 rounded-lg bg-[#FAF8F5] border border-[#E7E3DC] text-sm text-[#1C1917] focus:outline-none focus:border-[#4A5D4E] transition-colors"
                      />
                    </div>

                    {/* Email */}
                    <div>
                      <label className="block text-xs uppercase tracking-wider text-[#57534E] font-medium mb-2">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="anand@example.com"
                        className="w-full px-4 py-3 rounded-lg bg-[#FAF8F5] border border-[#E7E3DC] text-sm text-[#1C1917] focus:outline-none focus:border-[#4A5D4E] transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {/* Phone */}
                    <div>
                      <label className="block text-xs uppercase tracking-wider text-[#57534E] font-medium mb-2">
                        Phone / WhatsApp *
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        required
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="+91 98765 43210"
                        className="w-full px-4 py-3 rounded-lg bg-[#FAF8F5] border border-[#E7E3DC] text-sm text-[#1C1917] focus:outline-none focus:border-[#4A5D4E] transition-colors"
                      />
                    </div>

                    {/* Project Type */}
                    <div>
                      <label className="block text-xs uppercase tracking-wider text-[#57534E] font-medium mb-2">
                        Project Category
                      </label>
                      <select
                        name="projectType"
                        value={formData.projectType}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-lg bg-[#FAF8F5] border border-[#E7E3DC] text-sm text-[#1C1917] focus:outline-none focus:border-[#4A5D4E] transition-colors"
                      >
                        <option value="Modular Kitchen">Modular Kitchen</option>
                        <option value="Bedrooms & Wardrobes">Bedrooms & Wardrobes</option>
                        <option value="Living Room & TV Unit">Living Room & TV Unit</option>
                        <option value="Pooja Unit">Pooja Unit</option>
                        <option value="Full Home Residential Turnkey">Full Home Residential Turnkey</option>
                        <option value="3D Visualization & Renders Only">3D Visualization & Renders Only</option>
                        <option value="2D Production Drawings">2D Production Drawings</option>
                      </select>
                    </div>
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-[#57534E] font-medium mb-2">
                      Project Details / Room Dimensions / Notes
                    </label>
                    <textarea
                      name="message"
                      rows={4}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Tell me about your property location, tentative timeline, budget range, or any specific design styles you prefer..."
                      className="w-full px-4 py-3 rounded-lg bg-[#FAF8F5] border border-[#E7E3DC] text-sm text-[#1C1917] focus:outline-none focus:border-[#4A5D4E] transition-colors resize-none"
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center space-x-2 bg-[#1C1917] text-[#FAF8F5] py-4 rounded-lg text-xs uppercase tracking-widest font-semibold hover:bg-[#4A5D4E] transition-all duration-300 shadow-md cursor-pointer"
                  >
                    <span>Submit Project Details</span>
                    <Send className="w-4 h-4" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
