import React from 'react';
import { CheckCircle2 } from 'lucide-react';
import {
  ABOUT_BULLETS,
  FABRICATED_MATERIALS,
  SHOP_FABRICATION_IMAGE,
  WHY_CHOOSE_STATS,
} from '../data/projectsCatalog';
import { StoneImage } from './StoneImage';

export const AboutSection: React.FC = () => {
  return (
    <>
      {/* About DL Countertops */}
      <section
        id="about-section"
        className="bg-[#F5F5F3] py-14 sm:py-20 px-5 sm:px-8 border-b border-[#A7A6A7]/40"
      >
        <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column */}
          <div className="lg:col-span-6">
            <p className="text-[11px] font-medium tracking-[0.2em] uppercase text-[#105C97] mb-2">
              About DL Countertops
            </p>
            <h2 className="font-serif-luxury text-3xl sm:text-4xl font-semibold text-[#0E2C50] mb-4">
              Experience You Can Count On
            </h2>

            <p className="text-base text-[#111B29] leading-relaxed mb-6">
              At DL Countertops LLC, we focus on understanding each
              customer&apos;s needs and delivering countertop solutions with
              careful attention throughout every project.
            </p>

            {/* 4 Key Company Highlights */}
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-7">
              {ABOUT_BULLETS.map((bullet) => (
                <li
                  key={bullet}
                  className="bg-[#FFFFFF] border border-[#A7A6A7]/45 rounded-md px-4 py-3 flex items-center gap-2.5 text-sm font-medium text-[#0E2C50]"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#105C97] shrink-0" />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>

            {/* Stone Materials Fabricated */}
            <div>
              <p className="text-[11px] font-medium tracking-[0.16em] uppercase text-[#105C97] mb-2.5">
                Materials We Fabricate &amp; Install
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {FABRICATED_MATERIALS.map((material) => (
                  <div
                    key={material}
                    className="bg-[#FFFFFF] border border-[#A7A6A7]/50 rounded-md px-4 py-2 text-sm font-medium text-[#0E2C50]"
                  >
                    {material}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Real Shop Template Layout Photograph */}
          <div className="lg:col-span-6">
            <figure className="bg-[#FFFFFF] border border-[#A7A6A7]/50 rounded-lg p-2.5 shadow-sm">
              <div className="aspect-[4/3] w-full overflow-hidden rounded-sm bg-[#F5F5F3]">
                <StoneImage
                  src={SHOP_FABRICATION_IMAGE.src}
                  alt={SHOP_FABRICATION_IMAGE.alt}
                  className="w-full h-full object-cover"
                />
              </div>
              <figcaption className="pt-2.5 px-1 text-xs text-[#111B29]/75">
                {SHOP_FABRICATION_IMAGE.caption}
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* Why Choose Us & Verified Statistics + Meet Our Team */}
      <section className="bg-[#0E2C50] text-[#FFFFFF] py-14 sm:py-20 px-5 sm:px-8 border-b border-[#105C97]/50">
        <div className="max-w-[1280px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Why Choose Us Copy */}
            <div className="lg:col-span-6">
              <p className="text-[11px] font-medium tracking-[0.2em] uppercase text-[#D3C7B6] mb-2">
                Why Choose Us
              </p>
              <h2 className="font-serif-luxury text-3xl sm:text-4xl font-semibold text-[#FFFFFF] mb-4">
                Experience, Reliability &amp; Quality Workmanship
              </h2>
              <p className="text-base text-[#F5F5F3]/85 leading-relaxed mb-8">
                With 18 years of industry experience, DL Countertops LLC brings
                dependable service, attentive project handling, and quality
                workmanship to help deliver results customers can appreciate.
              </p>

              {/* Meet Our Team */}
              <div className="pt-6 border-t border-[#D3C7B6]/25">
                <p className="text-[11px] font-medium tracking-[0.2em] uppercase text-[#D3C7B6] mb-2">
                  Meet Our Team
                </p>
                <h3 className="font-serif-luxury text-2xl sm:text-3xl font-semibold text-[#FFFFFF] mb-2.5">
                  The People Behind Our Craftsmanship
                </h3>
                <p className="text-sm sm:text-base text-[#F5F5F3]/85 leading-relaxed">
                  Our team brings hands-on experience, attention to detail, and
                  a commitment to delivering dependable countertop services from
                  start to finish.
                </p>
              </div>
            </div>

            {/* Right Column: 4 Metrics Grid */}
            <div className="lg:col-span-6 grid grid-cols-2 gap-4">
              {WHY_CHOOSE_STATS.map((stat) => (
                <div
                  key={stat.label}
                  className="bg-[#111B29]/55 border border-[#D3C7B6]/30 rounded-lg p-6 sm:p-8 flex flex-col justify-between"
                >
                  <p className="font-serif-luxury text-4xl sm:text-5xl font-semibold text-[#D3C7B6] tabular-nums mb-2">
                    {stat.value}
                  </p>
                  <p className="text-xs sm:text-sm font-medium tracking-[0.06em] uppercase text-[#F5F5F3]">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
