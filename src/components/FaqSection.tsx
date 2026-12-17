import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '../data/projectsCatalog';

export const FaqSection: React.FC = () => {
  const [openId, setOpenId] = useState<string>(FAQ_ITEMS[0].id);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? '' : id));
  };

  return (
    <section
      id="faq-section"
      className="bg-[#FFFFFF] py-14 sm:py-20 px-5 sm:px-8 border-b border-[#A7A6A7]/40"
    >
      <div className="max-w-[960px] mx-auto">
        <div className="mb-8 sm:mb-10">
          <p className="text-[11px] font-medium tracking-[0.2em] uppercase text-[#105C97] mb-2">
            Common Questions
          </p>
          <h2 className="font-serif-luxury text-3xl sm:text-4xl font-semibold text-[#0E2C50]">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="divide-y divide-[#A7A6A7]/45 border-y border-[#A7A6A7]/45">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div key={item.id} className="py-4 sm:py-5">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => toggleItem(item.id)}
                  className="w-full flex items-center justify-between gap-4 text-left py-1 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#105C97] rounded-sm"
                >
                  <span className="font-serif-luxury text-xl sm:text-2xl font-semibold text-[#0E2C50] group-hover:text-[#105C97] transition-colors">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-[#A7A6A7] group-hover:text-[#105C97] shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-[#0E2C50]' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <p className="mt-3 text-sm sm:text-base text-[#111B29] leading-relaxed pr-8">
                    {item.answer}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
