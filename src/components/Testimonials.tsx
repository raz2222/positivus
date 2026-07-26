import { useEffect, useState } from "react";
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import { useLanguage } from "@/i18n/LanguageProvider";
import bubble from "@/assets/testimonial-bubble.svg";
import arrowLeft from "@/assets/arrow-left.svg";
import arrowRight from "@/assets/arrow-right.svg";

const Testimonials = () => {
  const { t, isRtl } = useLanguage();
  const items = t.testimonials.items;
  const count = items.length;
  const [active, setActive] = useState(1);

  // Keep the index valid if the language (and therefore the list) changes.
  useEffect(() => {
    setActive((i) => Math.min(i, count - 1));
  }, [count]);

  const go = (delta: number) => setActive((i) => (i + delta + count) % count);

  return (
    <section className="container-positivus mt-[60px] lg:mt-[100px]">
      <SectionHeading
        title={t.testimonials.heading}
        description={t.testimonials.description}
        descriptionClassName="md:max-w-[473px]"
      />

      <Reveal
        variant="scale"
        className="mt-10 overflow-hidden rounded-card bg-dark py-[40px] sm:py-[50px] lg:mt-20 lg:pb-[45px] lg:pt-[84px]"
      >
        {/* Track — the active card is centred, neighbours peek at the edges.
            The slide direction follows the reading direction. */}
        <div className="overflow-hidden">
          <div
            className="flex items-stretch transition-transform duration-500 ease-out"
            style={{
              width: `${count * 100}%`,
              transform: `translateX(${isRtl ? "" : "-"}${(active * 100) / count}%)`,
            }}
          >
            {items.map((item, i) => (
              <div
                key={i}
                className="flex shrink-0 flex-col items-center px-4 sm:px-5 lg:px-[60px]"
                style={{ width: `${100 / count}%` }}
                aria-hidden={i !== active}
              >
                <div
                  className={`flex w-full max-w-[606px] flex-col items-end gap-5 transition-all duration-500 ease-smooth ${
                    i === active ? "scale-100 opacity-100" : "scale-[0.93] opacity-40"
                  }`}
                >
                  <div className="relative w-full">
                    {/* 606 x 266 speech bubble; the tail mirrors in Hebrew. */}
                    <img
                      src={bubble}
                      alt=""
                      className="flip-rtl block w-full"
                      aria-hidden="true"
                    />
                    <p className="absolute inset-x-[8.4%] top-[15%] text-[11px] leading-[1.35] text-white sm:top-[17%] sm:text-[14px] lg:text-[18px] lg:leading-[1.4]">
                      {item.quote}
                    </p>
                  </div>
                  <div className="w-full text-start [padding-inline-start:52px] lg:w-[526px]">
                    <p className="text-[18px] font-medium text-primary lg:text-[20px]">
                      {item.name}
                    </p>
                    <p className="text-[16px] text-white lg:text-[18px]">{item.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Navigation: arrow — stars — arrow */}
        <div className="mx-auto mt-[40px] flex w-full max-w-[564px] items-center justify-between px-5 lg:mt-[124px] lg:px-0">
          <button
            type="button"
            onClick={() => go(isRtl ? 1 : -1)}
            aria-label={t.testimonials.previous}
            className="p-2 transition-transform duration-300 ease-springy hover:scale-125"
          >
            {/* Mirrored in RTL so the arrow on the right always points right. */}
            <span className="flip-rtl block">
              <img src={arrowLeft} alt="" className="h-[22.09px] w-[23px]" />
            </span>
          </button>

          <div className="flex items-center gap-[19px]">
            {items.map((item, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setActive(i)}
                aria-label={`${t.testimonials.showFrom} ${item.name}`}
                aria-current={i === active}
                className="p-1 transition-opacity"
              >
                <svg
                  width="28"
                  height="28"
                  viewBox="0 0 14 14"
                  fill="none"
                  className={`transition-all duration-300 ease-springy ${
                    i === active
                      ? "scale-125 opacity-100"
                      : "scale-100 opacity-40 hover:opacity-70"
                  }`}
                  aria-hidden="true"
                >
                  <path
                    d="M7.0099 2.05941L14 0L11.9604 7.0099L14 14L7.0099 11.9604L0 14L2.05941 7.0099L0 0L7.0099 2.05941Z"
                    fill="#B9FF66"
                  />
                </svg>
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => go(isRtl ? -1 : 1)}
            aria-label={t.testimonials.next}
            className="p-2 transition-transform duration-300 ease-springy hover:scale-125"
          >
            <span className="flip-rtl block">
              <img src={arrowRight} alt="" className="h-[22.09px] w-[23px] rotate-180" />
            </span>
          </button>
        </div>
      </Reveal>
    </section>
  );
};

export default Testimonials;
