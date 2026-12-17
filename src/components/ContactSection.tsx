import React, { useEffect, useState } from 'react';
import { Check, Clock, ExternalLink, MapPin, Phone } from 'lucide-react';
import {
  COMPANY_INFO,
  CORE_SERVICES,
  FABRICATED_MATERIALS,
  FABRICATION_SPACES,
} from '../data/projectsCatalog';

interface ContactSectionProps {
  preselectedTopic?: string;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  preselectedTopic = '',
}) => {
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [serviceType, setServiceType] = useState('Fabrication & Installation');
  const [projectSpace, setProjectSpace] = useState(
    preselectedTopic || 'Kitchens & Kitchen Countertops'
  );
  const [material, setMaterial] = useState('Not decided yet');
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!preselectedTopic) return;
    const isCore = CORE_SERVICES.some((s) => s.title === preselectedTopic);
    if (isCore) {
      setServiceType(preselectedTopic);
    } else {
      setProjectSpace(preselectedTopic);
    }
  }, [preselectedTopic]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !contact.trim()) return;
    setSubmitted(true);
  };

  return (
    <section
      id="contact-section"
      className="bg-[#F5F5F3] py-14 sm:py-20 px-5 sm:px-8"
    >
      <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Left Column: Direct Business Contact Details */}
        <div className="lg:col-span-5 bg-[#0E2C50] text-[#FFFFFF] rounded-lg p-7 sm:p-9 border border-[#105C97]/40 shadow-sm">
          <p className="text-[11px] font-medium tracking-[0.2em] uppercase text-[#D3C7B6] mb-2">
            Get In Touch
          </p>
          <h2 className="font-serif-luxury text-3xl sm:text-4xl font-semibold text-[#FFFFFF] mb-4">
            Let&apos;s Discuss Your Countertop Project
          </h2>
          <p className="text-sm text-[#F5F5F3]/85 leading-relaxed mb-7">
            Have a countertop project in mind? Connect with DL Countertops LLC
            to discuss your needs and get started with experienced
            professionals.
          </p>

          <div className="space-y-5 text-sm">
            <div className="flex items-start gap-3.5">
              <Phone className="w-4 h-4 text-[#D3C7B6] shrink-0 mt-1" />
              <div>
                <p className="text-[11px] uppercase tracking-[0.14em] text-[#D3C7B6] mb-0.5">
                  Phone
                </p>
                <a
                  href={COMPANY_INFO.phoneHref}
                  className="text-base font-medium text-[#FFFFFF] hover:text-[#D3C7B6] transition-colors tabular-nums"
                >
                  {COMPANY_INFO.phoneDisplay}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <MapPin className="w-4 h-4 text-[#D3C7B6] shrink-0 mt-1" />
              <div>
                <p className="text-[11px] uppercase tracking-[0.14em] text-[#D3C7B6] mb-0.5">
                  Location &amp; Service Area
                </p>
                <p className="text-[#FFFFFF]">
                  {COMPANY_INFO.location} · Serving {COMPANY_INFO.serviceArea}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <Clock className="w-4 h-4 text-[#D3C7B6] shrink-0 mt-1" />
              <div>
                <p className="text-[11px] uppercase tracking-[0.14em] text-[#D3C7B6] mb-1">
                  Availability
                </p>
                <ul className="space-y-1 text-[#F5F5F3]/85">
                  {COMPANY_INFO.hours.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Social Links */}
          <div className="mt-8 pt-6 border-t border-[#D3C7B6]/25">
            <p className="text-[11px] uppercase tracking-[0.14em] text-[#D3C7B6] mb-3">
              Follow Us
            </p>
            <div className="flex flex-wrap items-center gap-3">
              {COMPANY_INFO.socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 border border-[#D3C7B6]/40 hover:bg-[#105C97] hover:border-[#105C97] text-[#FFFFFF] px-3.5 py-2 text-xs font-medium tracking-[0.06em] uppercase rounded-md transition-colors"
                >
                  <span>{social.label}</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Project Estimate Form */}
        <div className="lg:col-span-7 bg-[#FFFFFF] border border-[#A7A6A7]/45 rounded-lg p-7 sm:p-9 shadow-sm">
          {submitted ? (
            <div className="py-10 text-center max-w-md mx-auto">
              <div className="w-12 h-12 rounded-md bg-[#0E2C50] text-[#D3C7B6] flex items-center justify-center mx-auto mb-4">
                <Check className="w-6 h-6" />
              </div>
              <h3 className="font-serif-luxury text-3xl font-semibold text-[#0E2C50] mb-2">
                Message Received
              </h3>
              <p className="text-sm text-[#111B29]/80 leading-relaxed mb-6">
                Thank you, {name}. Your {serviceType.toLowerCase()} inquiry for{' '}
                {projectSpace} has been noted. For immediate 24/7 assistance,
                call us at{' '}
                <a
                  href={COMPANY_INFO.phoneHref}
                  className="font-medium text-[#105C97] hover:text-[#0E2C50] underline"
                >
                  {COMPANY_INFO.phoneDisplay}
                </a>
                .
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setName('');
                  setContact('');
                  setNotes('');
                }}
                className="border border-[#0E2C50] text-[#0E2C50] hover:bg-[#105C97] hover:border-[#105C97] hover:text-[#FFFFFF] px-5 py-2.5 text-xs font-medium tracking-[0.12em] uppercase rounded-md transition-colors"
              >
                Send Another Inquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="mb-2">
                <h3 className="font-serif-luxury text-2xl sm:text-3xl font-semibold text-[#0E2C50]">
                  Get a Free Estimate
                </h3>
                <p className="text-sm text-[#111B29]/75 mt-1">
                  Share your project details or call{' '}
                  <a
                    href={COMPANY_INFO.phoneHref}
                    className="font-medium text-[#105C97] hover:text-[#0E2C50] underline"
                  >
                    {COMPANY_INFO.phoneDisplay}
                  </a>{' '}
                  anytime (24/7 availability).
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="dl-name"
                    className="block text-xs font-medium tracking-[0.06em] uppercase text-[#0E2C50] mb-1.5"
                  >
                    Your Name
                  </label>
                  <input
                    id="dl-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Full name"
                    className="w-full rounded-md bg-[#F5F5F3] border border-[#A7A6A7]/60 px-3.5 py-2.5 text-sm text-[#111B29] focus:outline-none focus:border-[#105C97]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="dl-contact"
                    className="block text-xs font-medium tracking-[0.06em] uppercase text-[#0E2C50] mb-1.5"
                  >
                    Phone or Email
                  </label>
                  <input
                    id="dl-contact"
                    type="text"
                    required
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                    placeholder="(925) 000-0000 or email"
                    className="w-full rounded-md bg-[#F5F5F3] border border-[#A7A6A7]/60 px-3.5 py-2.5 text-sm text-[#111B29] focus:outline-none focus:border-[#105C97]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label
                    htmlFor="dl-service"
                    className="block text-xs font-medium tracking-[0.06em] uppercase text-[#0E2C50] mb-1.5"
                  >
                    Service Needed
                  </label>
                  <select
                    id="dl-service"
                    value={serviceType}
                    onChange={(e) => setServiceType(e.target.value)}
                    className="w-full rounded-md bg-[#F5F5F3] border border-[#A7A6A7]/60 px-3.5 py-2.5 text-sm text-[#111B29] focus:outline-none focus:border-[#105C97]"
                  >
                    {CORE_SERVICES.map((s) => (
                      <option key={s.id} value={s.title}>
                        {s.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="dl-space"
                    className="block text-xs font-medium tracking-[0.06em] uppercase text-[#0E2C50] mb-1.5"
                  >
                    Project Space
                  </label>
                  <select
                    id="dl-space"
                    value={projectSpace}
                    onChange={(e) => setProjectSpace(e.target.value)}
                    className="w-full rounded-md bg-[#F5F5F3] border border-[#A7A6A7]/60 px-3.5 py-2.5 text-sm text-[#111B29] focus:outline-none focus:border-[#105C97]"
                  >
                    {FABRICATION_SPACES.map((space) => (
                      <option key={space.id} value={space.title}>
                        {space.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="dl-material"
                    className="block text-xs font-medium tracking-[0.06em] uppercase text-[#0E2C50] mb-1.5"
                  >
                    Stone Material
                  </label>
                  <select
                    id="dl-material"
                    value={material}
                    onChange={(e) => setMaterial(e.target.value)}
                    className="w-full rounded-md bg-[#F5F5F3] border border-[#A7A6A7]/60 px-3.5 py-2.5 text-sm text-[#111B29] focus:outline-none focus:border-[#105C97]"
                  >
                    <option value="Not decided yet">Not decided yet</option>
                    {FABRICATED_MATERIALS.map((mat) => (
                      <option key={mat} value={mat}>
                        {mat}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="dl-notes"
                  className="block text-xs font-medium tracking-[0.06em] uppercase text-[#0E2C50] mb-1.5"
                >
                  Project Details
                </label>
                <textarea
                  id="dl-notes"
                  rows={4}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Tell us about your project, dimensions, demolition needs, or timeline..."
                  className="w-full rounded-md bg-[#F5F5F3] border border-[#A7A6A7]/60 px-3.5 py-2.5 text-sm text-[#111B29] focus:outline-none focus:border-[#105C97] resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full sm:w-auto bg-[#0E2C50] hover:bg-[#105C97] text-[#FFFFFF] px-7 py-3.5 text-xs font-medium tracking-[0.12em] uppercase rounded-md transition-colors duration-200"
              >
                Get a Free Estimate
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};
