import React, { useState } from 'react';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Star,
} from 'lucide-react';
import { TESTIMONIALS } from '../data/stoneCatalog';

interface TestimonialsAndQuoteSectionProps {
  preselectedMaterial?: string;
}

export const TestimonialsAndQuoteSection: React.FC<
  TestimonialsAndQuoteSectionProps
> = ({ preselectedMaterial }) => {
  const [quoteIdx, setQuoteIdx] = useState(0);
  const [formState, setFormState] = useState({
    name: '',
    phone: '',
    email: '',
    projectType: 'Kitchen Island & Countertops',
    material: preselectedMaterial || 'Calacatta / Marble',
    message: '',
  });
  const [errorMsg, setErrorMsg] = useState('');
  const [submitted, setSubmitted] = useState(false);

  React.useEffect(() => {
    if (preselectedMaterial) {
      setFormState((prev) => ({ ...prev, material: preselectedMaterial }));
    }
  }, [preselectedMaterial]);

  const activeTestimonial = TESTIMONIALS[quoteIdx];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!formState.name.trim()) {
      setErrorMsg('Please enter your full name.');
      return;
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(formState.email.trim())) {
      setErrorMsg('Please provide a valid email address.');
      return;
    }
    if (formState.phone.trim().length < 7) {
      setErrorMsg('Please include a valid contact phone number.');
      return;
    }

    setSubmitted(true);
  };

  return (
    <>
      {/* Section 10: Minimal Serif Quote Slider */}
      <section
        aria-label="Client Testimonials"
        className="bg-ivory-marble py-16 md:py-28 px-5 sm:px-8 border-t border-[#E9E6E1]"
      >
        <div className="max-w-[960px] mx-auto text-center">
          <p className="text-[11px] tracking-[0.22em] uppercase text-[#8A6A1F] font-medium mb-6">
            Client &amp; Architect Perspectives
          </p>

          {/* 5 Gold Stars */}
          <div
            className="flex items-center justify-center gap-1.5 mb-8"
            aria-label="5 out of 5 stars"
          >
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                className="w-4 h-4 fill-[#C9A24B] text-[#C9A24B]"
                aria-hidden="true"
              />
            ))}
          </div>

          <blockquote className="font-serif-luxury italic text-2xl sm:text-4xl leading-[1.35] text-[#121212] mb-8">
            “{activeTestimonial.quote}”
          </blockquote>

          <div className="mb-10">
            <p className="text-sm tracking-[0.14em] uppercase font-medium text-[#121212]">
              {activeTestimonial.author}
            </p>
            <p className="text-xs text-[#5C5954] mt-1">
              {activeTestimonial.role} · {activeTestimonial.projectContext}
            </p>
          </div>

          <div className="flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={() =>
                setQuoteIdx(
                  (i) => (i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length
                )
              }
              aria-label="Previous testimonial"
              className="w-10 h-10 rounded-full border border-[#E9E6E1] bg-[#FFFFFF] flex items-center justify-center text-[#121212] hover:border-[#C9A24B] transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <span className="text-xs tracking-[0.18em] text-[#5C5954] tabular-nums">
              0{quoteIdx + 1} / 0{TESTIMONIALS.length}
            </span>

            <button
              type="button"
              onClick={() =>
                setQuoteIdx((i) => (i + 1) % TESTIMONIALS.length)
              }
              aria-label="Next testimonial"
              className="w-10 h-10 rounded-full border border-[#E9E6E1] bg-[#FFFFFF] flex items-center justify-center text-[#121212] hover:border-[#C9A24B] transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Section 11: Final CTA Band + Quote Consultation Form */}
      <section
        id="quote-section"
        className="bg-black-marble py-16 md:py-28 lg:py-32 px-5 sm:px-8 border-t border-[#C9A24B]/25"
      >
        <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Studio Invitation */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3 mb-4">
              <span className="w-6 h-[1px] bg-[#C9A24B]" aria-hidden="true" />
              <p className="text-[11px] tracking-[0.22em] uppercase text-[#E6C77A] font-medium">
                Private Showroom &amp; Estimates
              </p>
            </div>

            <h2 className="font-serif-luxury text-4xl sm:text-5xl font-semibold leading-[1.08] text-[#FFFFFF] mb-6">
              Let’s Design Your Dream Surface
            </h2>

            <p className="text-base text-[#F8F6F2]/75 font-light leading-relaxed mb-8">
              Share your architectural plans, rough dimensions, or desired stone
              palette. Our specialists respond within one business day with slab
              availability and a transparent project estimate.
            </p>

            <div className="space-y-4 pt-6 border-t border-[#C9A24B]/20 text-sm text-[#F8F6F2]/80 font-light">
              <p>
                <span className="text-[#C9A24B] uppercase tracking-[0.14em] text-xs block mb-0.5">
                  Direct Studio Line
                </span>
                (555) 284-9100 · conciergedesk@dlcountertops.com
              </p>
              <p>
                <span className="text-[#C9A24B] uppercase tracking-[0.14em] text-xs block mb-0.5">
                  Private Slab Viewing
                </span>
                Monday – Saturday · By Appointment &amp; Walk-In Hours
              </p>
            </div>
          </div>

          {/* Right Consultation Form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl bg-[#121212]/90 border border-[#C9A24B]/30 p-7 sm:p-10 shadow-2xl">
              {submitted ? (
                <div className="py-10 text-center">
                  <CheckCircle2 className="w-12 h-12 text-[#C9A24B] mx-auto mb-4" />
                  <h3 className="font-serif-luxury text-3xl text-[#FFFFFF] mb-3">
                    Consultation Request Received
                  </h3>
                  <p className="text-sm text-[#F8F6F2]/75 font-light max-w-md mx-auto mb-7 leading-relaxed">
                    Thank you, {formState.name}. A senior stone advisor will
                    reach out within 24 hours regarding your{' '}
                    {formState.projectType.toLowerCase()} in{' '}
                    {formState.material}.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setFormState({
                        name: '',
                        phone: '',
                        email: '',
                        projectType: 'Kitchen Island & Countertops',
                        material: 'Calacatta / Marble',
                        message: '',
                      });
                    }}
                    className="rounded-full border border-[#C9A24B] px-7 py-3 text-xs tracking-[0.16em] uppercase text-[#E6C77A] hover:bg-gold-gradient hover:text-[#0B0B0B] hover:border-transparent transition-all"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="quote-name"
                        className="block text-[11px] tracking-[0.16em] uppercase text-[#E6C77A] mb-2"
                      >
                        Full Name *
                      </label>
                      <input
                        id="quote-name"
                        type="text"
                        required
                        value={formState.name}
                        onChange={(e) =>
                          setFormState({ ...formState, name: e.target.value })
                        }
                        placeholder="Elena Vance"
                        className="w-full rounded-xl bg-[#0B0B0B] border border-[#F8F6F2]/15 px-4 py-3 text-sm text-[#FFFFFF] placeholder:text-[#F8F6F2]/30 focus:outline-none focus:border-[#C9A24B] transition-colors"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="quote-phone"
                        className="block text-[11px] tracking-[0.16em] uppercase text-[#E6C77A] mb-2"
                      >
                        Phone Number *
                      </label>
                      <input
                        id="quote-phone"
                        type="tel"
                        required
                        value={formState.phone}
                        onChange={(e) =>
                          setFormState({ ...formState, phone: e.target.value })
                        }
                        placeholder="(555) 019-2834"
                        className="w-full rounded-xl bg-[#0B0B0B] border border-[#F8F6F2]/15 px-4 py-3 text-sm text-[#FFFFFF] placeholder:text-[#F8F6F2]/30 focus:outline-none focus:border-[#C9A24B] transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="quote-email"
                        className="block text-[11px] tracking-[0.16em] uppercase text-[#E6C77A] mb-2"
                      >
                        Email Address *
                      </label>
                      <input
                        id="quote-email"
                        type="email"
                        required
                        value={formState.email}
                        onChange={(e) =>
                          setFormState({ ...formState, email: e.target.value })
                        }
                        placeholder="elena@studio.com"
                        className="w-full rounded-xl bg-[#0B0B0B] border border-[#F8F6F2]/15 px-4 py-3 text-sm text-[#FFFFFF] placeholder:text-[#F8F6F2]/30 focus:outline-none focus:border-[#C9A24B] transition-colors"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="quote-project-type"
                        className="block text-[11px] tracking-[0.16em] uppercase text-[#E6C77A] mb-2"
                      >
                        Project Type
                      </label>
                      <select
                        id="quote-project-type"
                        value={formState.projectType}
                        onChange={(e) =>
                          setFormState({
                            ...formState,
                            projectType: e.target.value,
                          })
                        }
                        className="w-full rounded-xl bg-[#0B0B0B] border border-[#F8F6F2]/15 px-4 py-3 text-sm text-[#FFFFFF] focus:outline-none focus:border-[#C9A24B] transition-colors"
                      >
                        <option>Kitchen Island &amp; Countertops</option>
                        <option>Primary Bath Vanity &amp; Shower</option>
                        <option>Full Residence Stone Package</option>
                        <option>Fireplace Surround / Custom Slab</option>
                        <option>Commercial / Hospitality Suite</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="quote-material"
                      className="block text-[11px] tracking-[0.16em] uppercase text-[#E6C77A] mb-2"
                    >
                      Preferred Material
                    </label>
                    <select
                      id="quote-material"
                      value={formState.material}
                      onChange={(e) =>
                        setFormState({
                          ...formState,
                          material: e.target.value,
                        })
                      }
                      className="w-full rounded-xl bg-[#0B0B0B] border border-[#F8F6F2]/15 px-4 py-3 text-sm text-[#FFFFFF] focus:outline-none focus:border-[#C9A24B] transition-colors"
                    >
                      <option>Calacatta / Marble</option>
                      <option>Taj Mahal / Natural Quartzite</option>
                      <option>Granite (Honed or Leathered)</option>
                      <option>Engineered Architectural Quartz</option>
                      <option>Large-Format Sintered Porcelain</option>
                      <option>Undecided — Request Slab Guidance</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="quote-message"
                      className="block text-[11px] tracking-[0.16em] uppercase text-[#E6C77A] mb-2"
                    >
                      Project Notes &amp; Dimensions
                    </label>
                    <textarea
                      id="quote-message"
                      rows={3}
                      value={formState.message}
                      onChange={(e) =>
                        setFormState({ ...formState, message: e.target.value })
                      }
                      placeholder="Share approximate square footage, waterfall edges, desired timeline, or showroom visit date..."
                      className="w-full rounded-xl bg-[#0B0B0B] border border-[#F8F6F2]/15 px-4 py-3 text-sm text-[#FFFFFF] placeholder:text-[#F8F6F2]/30 focus:outline-none focus:border-[#C9A24B] transition-colors"
                    />
                  </div>

                  {errorMsg && (
                    <p
                      role="alert"
                      className="text-xs text-[#E6C77A] bg-[#C9A24B]/10 border border-[#C9A24B]/30 rounded-lg px-4 py-2.5"
                    >
                      {errorMsg}
                    </p>
                  )}

                  <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <button
                      type="submit"
                      className="rounded-full bg-gold-gradient bg-gold-gradient-hover text-[#0B0B0B] px-8 py-3.5 text-xs tracking-[0.16em] uppercase font-medium transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap"
                    >
                      Book a Free Consultation
                    </button>
                    <span className="text-xs text-[#F8F6F2]/55">
                      Zero obligation · Private slab reservations available
                    </span>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
