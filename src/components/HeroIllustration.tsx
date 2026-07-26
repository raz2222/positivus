import heroFrame from "@/assets/hero-frame.svg";
import heroFrame1 from "@/assets/hero-frame-1.svg";
import ellipse7 from "@/assets/hero-ellipse-7.svg";
import ellipse14 from "@/assets/hero-ellipse-14.svg";
import ellipse15 from "@/assets/hero-ellipse-15.svg";
import ellipse16 from "@/assets/hero-ellipse-16.svg";
import group from "@/assets/hero-group.svg";
import group1 from "@/assets/hero-group-1.svg";
import group2 from "@/assets/hero-group-2.svg";
import group3 from "@/assets/hero-group-3.svg";
import group4 from "@/assets/hero-group-4.svg";
import group5 from "@/assets/hero-group-5.svg";

/**
 * The hero collage, rebuilt piece-for-piece from Figma node 332:1228.
 *
 * The original is 600.46 x 515.00px of absolutely positioned vectors. Every
 * offset below is that same geometry expressed as a percentage of the
 * bounding box, so the whole composition scales fluidly while staying
 * pixel-accurate at any width. The wrapper keeps the 600.46:515 aspect ratio.
 *
 * Motion: the three concentric rings orbit at different speeds, the loose
 * dots drift, and the social pins stagger in on load. Every animated element
 * keeps its Figma position as the transform origin, so the static layout is
 * unchanged.
 */
const HeroIllustration = () => (
  <div
    className="relative aspect-[600.46/515] w-full max-w-[600.46px]"
    aria-hidden="true"
  >
    {/* Small lime square, bottom right */}
    <img
      src={heroFrame}
      alt=""
      className="absolute left-[48.7959%] top-[82.9123%] w-[5.9954%] animate-float-sm"
    />

    {/* 45deg rotated lime frame */}
    <div className="absolute left-[9.6593%] top-[60.7765%] flex h-[19.3118%] w-[16.5633%] items-center justify-center">
      {/* Rotation on the wrapper, drift on the image — keyframe transforms
          would otherwise clobber the Tailwind rotate. */}
      <div className="w-[70.7107%] rotate-45">
        <img
          src={heroFrame1}
          alt=""
          className="w-full animate-float"
          style={{ animationDelay: "-2s" }}
        />
      </div>
    </div>

    {/* Three stacked, rotated ellipse outlines — each orbits independently. */}
    {[
      { pos: { left: "6.7382%", top: "12.4271%" }, spin: "animate-orbit", delay: "0s" },
      { pos: { left: "3.3691%", top: "19.5475%" }, spin: "animate-orbit-reverse", delay: "-8s" },
      { pos: { left: "0%", top: "26.6698%" }, spin: "animate-orbit", delay: "-18s" },
    ].map((ring, i) => (
      <div
        key={i}
        className="absolute flex h-[73.3302%] w-[92.1434%] items-center justify-center"
        style={ring.pos}
      >
        <div
          className={`flex h-full w-full items-center justify-center ${ring.spin}`}
          style={{ animationDelay: ring.delay }}
        >
          <img
            src={ellipse7}
            alt=""
            className="h-[31.4967%] w-[102.3455%] max-w-none shrink-0 rotate-[28.88deg]"
          />
        </div>
      </div>
    ))}

    {/* Free-floating lime dots */}
    <img
      src={ellipse14}
      alt=""
      className="absolute left-[19.3185%] top-[17.2815%] w-[5.1627%] animate-float"
    />
    <img
      src={ellipse16}
      alt=""
      className="absolute left-[68.4475%] top-[82.524%] w-[3.3308%] animate-float-sm"
      style={{ animationDelay: "-1.5s" }}
    />
    <img
      src={ellipse15}
      alt=""
      className="absolute left-[9.6593%] top-[7.9611%] w-[7.8273%] animate-float"
      style={{ animationDelay: "-3s" }}
    />

    {/* Megaphone */}
    <img
      src={group}
      alt=""
      className="absolute left-[25.647%] top-[3.3806%] w-[56.7198%] animate-fade-up"
      style={{ animationDelay: "150ms" }}
    />

    {/* Social pins — staggered pop-in, then a slow drift. */}
    {[
      { src: group1, cls: "left-[68.0945%] top-0 w-[16.4401%]", d: 320 },
      { src: group2, cls: "left-[84.1938%] top-[2.4039%] w-[15.8062%]", d: 420 },
      { src: group3, cls: "left-[82.6533%] top-[22.3921%] w-[15.6628%]", d: 520 },
      { src: group4, cls: "left-[79.171%] top-[41.6542%] w-[16.9815%]", d: 620 },
      { src: group5, cls: "left-[84.3803%] top-[46.3746%] w-[6.525%]", d: 700 },
    ].map((pin) => (
      <div
        key={pin.d}
        className={`absolute animate-fade-up ${pin.cls}`}
        style={{ animationDelay: `${pin.d}ms` }}
      >
        <img
          src={pin.src}
          alt=""
          className="w-full animate-float-sm"
          style={{ animationDelay: `${-pin.d / 200}s` }}
        />
      </div>
    ))}
  </div>
);

export default HeroIllustration;
