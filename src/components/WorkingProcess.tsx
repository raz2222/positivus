import { useState } from "react";
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import { useLanguage } from "@/i18n/LanguageProvider";
import { cn } from "@/lib/utils";

import plusCircle from "@/assets/plus-circle.svg";
import plusGlyph from "@/assets/plus-glyph.svg";
import minusGlyph from "@/assets/minus-glyph.svg";

const STEP_NUMBERS = ["01", "02", "03", "04", "05", "06"];

/** 58px circle + plus/minus glyph, matching the Figma "Plus icon" component. */
const ToggleIcon = ({ open }: { open: boolean }) => (
  <span className="relative block h-[44px] w-[44px] shrink-0 transition-transform duration-300 ease-springy group-hover:scale-110 sm:h-[58px] sm:w-[58px]">
    <img src={plusCircle} alt="" className="absolute inset-0 h-full w-full" />
    {/* Both glyphs stay mounted and cross-fade, so the plus can rotate into
        the minus instead of popping. */}
    <img
      src={plusGlyph}
      alt=""
      className={cn(
        "absolute transition-all duration-300 ease-smooth",
        open ? "rotate-90 opacity-0" : "rotate-0 opacity-100",
      )}
      style={{ top: "27.59%", right: "29.17%", bottom: "29.17%", left: "27.59%" }}
    />
    <img
      src={minusGlyph}
      alt=""
      className={cn(
        "absolute transition-all duration-300 ease-smooth",
        open ? "rotate-0 opacity-100" : "-rotate-90 opacity-0",
      )}
      style={{ top: "44.83%", right: "34.9%", bottom: "45.45%", left: "34.48%" }}
    />
  </span>
);

const WorkingProcess = () => {
  const { t } = useLanguage();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="container-positivus mt-[60px] lg:mt-[140px]">
      <SectionHeading
        title={t.process.heading}
        description={t.process.description}
        descriptionClassName="md:max-w-[292px]"
      />

      <div className="mt-10 flex flex-col gap-[30px] lg:mt-20">
        {t.process.steps.map((step, i) => {
          const number = STEP_NUMBERS[i];
          const open = openIndex === i;
          return (
            <Reveal key={number} variant="up" delay={Math.min(i, 4) * 70}>
              <div
                className={cn(
                  "card-positivus card-hover overflow-hidden px-[30px] py-[30px] sm:px-[60px] sm:py-[41px]",
                  "transition-[background-color,transform,box-shadow] duration-300 ease-smooth",
                  open ? "bg-primary" : "bg-grey hover:bg-primary/40",
                )}
              >
                <h3>
                  <button
                    type="button"
                    onClick={() => setOpenIndex(open ? null : i)}
                    aria-expanded={open}
                    aria-controls={`process-panel-${number}`}
                    className="group flex w-full items-center justify-between gap-4 text-left"
                  >
                    <span className="flex items-center gap-[15px] sm:gap-[25px]">
                      <span
                        dir="ltr"
                        className="text-[26px] font-medium transition-transform duration-300 ease-smooth group-hover:-translate-y-[2px] sm:text-[40px] lg:text-[60px]"
                      >
                        {number}
                      </span>
                      <span className="text-[17px] font-medium sm:text-[22px] lg:text-[30px]">
                        {step.title}
                      </span>
                    </span>
                    <ToggleIcon open={open} />
                  </button>
                </h3>

                {/* 0fr -> 1fr grid trick: animates height without measuring. */}
                <div
                  id={`process-panel-${number}`}
                  className="grid-collapse"
                  data-open={open}
                  aria-hidden={!open}
                >
                  <div>
                    <div
                      className={cn(
                        "mt-[30px] border-t border-dark pt-[30px] transition-opacity duration-300",
                        open ? "opacity-100 delay-150" : "opacity-0",
                      )}
                    >
                      <p className="text-[16px] sm:text-[18px]">{step.body}</p>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
};

export default WorkingProcess;
