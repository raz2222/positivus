import SectionHeading from "@/components/SectionHeading";
import Button from "@/components/ui/Button";
import Reveal from "@/components/ui/Reveal";
import { useLanguage } from "@/i18n/LanguageProvider";
import { useCta } from "@/components/cta/CtaProvider";

import blobFrame from "@/assets/team-photo-frame.svg";
import linkedin from "@/assets/social-linkedin.svg";
import team1 from "@/assets/team-1-composite.png";
import team2 from "@/assets/team-2-composite.png";
import team3 from "@/assets/team-3-composite.png";
import team4 from "@/assets/team-4-composite.png";
import team5 from "@/assets/team-5-composite.png";
import team6 from "@/assets/team-6-composite.png";

/** Diameter of the four-petal blob avatar in the Figma file. */
const BLOB = 97.823;

interface Member {
  /**
   * A 196x196 (2x) PNG with the blob mask and lime multiply already baked in,
   * exactly as Figma composites them. Shipping the flattened result instead of
   * the full-bleed source keeps each avatar ~50KB rather than ~350KB.
   */
  photo: string;
}

const PHOTOS: Member[] = [
  { photo: team1 },
  { photo: team2 },
  { photo: team3 },
  { photo: team4 },
  { photo: team5 },
  { photo: team6 },
];

const Avatar = ({ member, name }: { member: Member; name: string }) => (
  <div className="relative shrink-0" style={{ width: BLOB + 5, height: BLOB + 5 }}>
    {/* Dark blob offset 5px down/right, creating the drop-shadow silhouette.
        On hover it drifts further out for a subtle parallax. */}
    <img
      src={blobFrame}
      alt=""
      className="absolute max-w-none transition-transform duration-500 ease-smooth group-hover/card:translate-x-[3px] group-hover/card:translate-y-[3px] group-hover/card:rotate-[8deg]"
      style={{ left: 5, top: 5, width: BLOB, height: BLOB }}
    />
    <img
      src={member.photo}
      alt={name}
      className="absolute left-0 top-0 max-w-none"
      style={{ width: BLOB, height: BLOB }}
    />
  </div>
);

const TeamCard = ({
  member,
  person,
  linkedinLabel,
}: {
  member: Member;
  person: { name: string; role: string; bio: string[] };
  linkedinLabel: string;
}) => (
  <article className="card-positivus card-hover group/card flex h-full flex-col items-start overflow-hidden bg-background px-[35px] py-[40px]">
    <div className="flex w-full flex-col items-start gap-[28px]">
      <div className="flex w-full items-start justify-between gap-4">
        <div className="flex items-end gap-5">
          <Avatar member={member} name={person.name} />
          <div className="pb-1">
            <p className="text-[20px] font-medium">{person.name}</p>
            <p className="text-[18px]">{person.role}</p>
          </div>
        </div>
        <a
          href="#team"
          aria-label={`${person.name} ${linkedinLabel}`}
          className="shrink-0 transition-transform duration-300 ease-springy hover:-translate-y-[3px] hover:scale-110"
        >
          <img src={linkedin} alt="" className="h-[34px] w-[34px]" />
        </a>
      </div>

      <div aria-hidden="true" className="h-px w-full bg-dark" />

      <div className="text-[18px]">
        {person.bio.map((line) => (
          <p key={line}>{line}</p>
        ))}
      </div>
    </div>
  </article>
);

const Team = () => {
  const { t } = useLanguage();
  const { openContact } = useCta();

  return (
    <section id="team" className="container-positivus mt-[60px] lg:mt-[140px]">
      <SectionHeading
        title={t.team.heading}
        description={t.team.description}
        descriptionClassName="md:max-w-[473px]"
      />

      <div className="mt-10 grid grid-cols-1 gap-[30px] md:grid-cols-2 lg:mt-20 lg:grid-cols-3 lg:gap-10">
        {PHOTOS.map((member, i) => (
          <Reveal key={i} variant="up" delay={(i % 3) * 110} className="h-full">
            <TeamCard
              member={member}
              person={t.team.members[i]}
              linkedinLabel={t.team.linkedin}
            />
          </Reveal>
        ))}
      </div>

      <Reveal variant="up" className="mt-10 flex justify-center lg:justify-end">
        <Button className="w-full sm:w-[269px]" onClick={() => openContact()}>
          {t.team.seeAll}
        </Button>
      </Reveal>
    </section>
  );
};

export default Team;
