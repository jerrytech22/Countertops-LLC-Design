import React, { useEffect, useState } from 'react';
import { Check, Compass, MapPin, Phone } from 'lucide-react';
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
            to discuss your needs and get started with our fabrication team.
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
              <Compass className="w-4 h-4 text-[#D3C7B6] shrink-0 mt-1" />
              <div>
                <p className="text-[11px] uppercase tracking-[0.14em] text-[#D3C7B6] mb-1">
                  Service Coverage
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
              {COMPANY_INFO.socialLinks.map((social) => {
                const isFacebook = social.label.toLowerCase() === 'facebook';
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    title={social.label}
                    className="w-11 h-11 rounded-full bg-[#111B29]/55 border border-[#D3C7B6]/40 hover:bg-[#105C97] hover:border-[#D3C7B6] text-[#FFFFFF] flex items-center justify-center transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D3C7B6]"
                  >
                    {isFacebook ? (
                      <svg
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                        className="w-5 h-5 fill-current"
                      >
                        <path d="M13.5 22v-8.2h2.76l.41-3.2H13.5V8.56c0-.93.26-1.56 1.59-1.56h1.7V4.14A22.7 22.7 0 0 0 14.32 4c-2.44 0-4.12 1.49-4.12 4.23v2.37H7.44v3.2h2.76V22h3.3Z" />
                      </svg>
                    ) : (
                      <svg
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                        className="w-5 h-5 fill-current"
                      >
                        <path d="M12 2.16c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.43.36 1.06.41 2.23.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.23-.22.56-.48.96-.9 1.38-.42.42-.82.68-1.38.9-.43.16-1.06.36-2.23.41-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.25-2.23-.41a3.7 3.7 0 0 1-1.38-.9 3.7 3.7 0 0 1-.9-1.38c-.16-.43-.36-1.06-.41-2.23-.06-1.27-.07-1.65-.07-4.85s.01-3.58.07-4.85c.05-1.17.25-1.8.41-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.43-.16 1.06-.36 2.23-.41 1.27-.06 1.65-.07 4.85-.07Zm0-2.16C8.74 0 8.33.01 7.05.07 5.78.13 4.9.33 4.14.63a5.87 5.87 0 0 0-2.12 1.38A5.87 5.87 0 0 0 .63 4.14C.33 4.9.13 5.78.07 7.05.01 8.33 0 8.74 0 12s.01 3.67.07 4.95c.06 1.27.26 2.15.56 2.91.31.8.72 1.47 1.38 2.12a5.87 5.87 0 0 0 2.13 1.39c.76.3 1.64.5 2.91.56C8.33 23.99 8.74 24 12 24s3.67-.01 4.95-.07c1.27-.06 2.15-.26 2.91-.56a5.87 5.87 0 0 0 2.12-1.38 5.87 5.87 0 0 0 1.39-2.13c.3-.76.5-1.64.56-2.91.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95c-.06-1.27-.26-2.15-.56-2.91a5.87 5.87 0 0 0-1.38-2.12A5.87 5.87 0 0 0 19.86.63c-.76-.3-1.64-.5-2.91-.56C15.67.01 15.26 0 12 0Zm0 5.84a6.16 6.16 0 1 0 0 12.32 6.16 6.16 0 0 0 0-12.32Zm0 10.16a4 4 0 1 1 0-8 4 4 0 0 1 0 8Zm7.84-10.4a1.44 1.44 0 1 1-2.88 0 1.44 1.44 0 0 1 2.88 0Z" />
                      </svg>
                    )}
                  </a>
                );
              })}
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
                {projectSpace} has been noted. For immediate assistance, call us
                at{' '}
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
                  to discuss your project.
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
