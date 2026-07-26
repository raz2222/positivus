import Reveal from "@/components/ui/Reveal";
import { useLanguage } from "@/i18n/LanguageProvider";
import brand1a from "@/assets/brand-1a.svg";
import brand1b from "@/assets/brand-1b.svg";
import brand2 from "@/assets/brand-2.svg";
import brand3a from "@/assets/brand-3a.svg";
import brand3b from "@/assets/brand-3b.svg";
import brand4 from "@/assets/brand-4.svg";
import brand5 from "@/assets/brand-5.svg";
import brand6 from "@/assets/brand-6.svg";

/**
 * Client logo strip. Each logo is a 48px-tall frame containing one or two
 * vectors inset by the exact percentages from Figma.
 *
 * Figma desaturates these with a luminosity blend; we use `grayscale` here
 * instead because the reveal wrapper's own stacking context would otherwise
 * leave `mix-blend-mode` with nothing to blend against. Against a white page
 * the two are visually identical, and hovering restores full colour.
 */
const LOGOS: { name: string; width: number; parts: { src: string; style: React.CSSProperties }[] }[] =
  [
    {
      name: "Amazon",
      width: 124.113,
      parts: [
        { src: brand1b, style: { top: "25%", right: "0.45%", bottom: "34.39%", left: 0 } },
        { src: brand1a, style: { top: "66.48%", right: "33.16%", bottom: "6.25%", left: "14.01%" } },
      ],
    },
    {
      name: "Dribbble",
      width: 126.369,
      parts: [{ src: brand2, style: { top: "18.89%", right: "0.48%", bottom: "24.39%", left: 0 } }],
    },
    {
      name: "HubSpot",
      width: 128.626,
      parts: [
        { src: brand3a, style: { top: "27.3%", right: "0.3%", bottom: "16.67%", left: 0 } },
        { src: brand3b, style: { top: "16.67%", right: "9.47%", bottom: "17.81%", left: "64.21%" } },
      ],
    },
    {
      name: "Notion",
      width: 145.551,
      parts: [{ src: brand4, style: { top: "12.5%", right: "0.35%", bottom: "15.73%", left: 0 } }],
    },
    {
      name: "Netflix",
      width: 125.241,
      parts: [{ src: brand5, style: { top: "20.83%", right: "-0.01%", bottom: "16.67%", left: 0 } }],
    },
    {
      name: "Zoom",
      width: 110.573,
      parts: [{ src: brand6, style: { top: "29.17%", right: "0.1%", bottom: "25%", left: 0 } }],
    },
  ];

const BrandLogos = () => {
  const { t } = useLanguage();

  return (
  <section
    aria-label={t.brands.label}
    className="container-positivus mt-[50px] lg:mt-[70px]"
  >
    <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-8 lg:justify-between lg:gap-0">
      {LOGOS.map((logo, i) => (
        <Reveal key={logo.name} variant="up" delay={i * 80} duration={600} className="shrink-0">
          {/* Desaturated by default (as designed); hovering lifts it and
              restores the logo's own colour. */}
          <div
            role="img"
            aria-label={logo.name}
            className="relative h-[38px] grayscale [transition:transform_300ms_cubic-bezier(0.22,1,0.36,1),filter_300ms] hover:-translate-y-1 hover:grayscale-0 lg:h-[48px]"
            style={{ width: logo.width, maxWidth: "40vw" }}
          >
            {logo.parts.map((part, pi) => (
              <img
                key={pi}
                src={part.src}
                alt=""
                className="absolute block max-w-none"
                style={part.style}
              />
            ))}
          </div>
        </Reveal>
      ))}
    </div>
  </section>
);
};

export default BrandLogos;
