import SectionWrapper from "../ui/section-wrapper";
import { SKILLS } from "@/data/constants";
import { SKILL_GROUPS } from "@/data/journey";

const SkillGroups = () => (
  <SectionWrapper id="systems" className="px-4 py-24 md:px-8 md:py-32">
    <div className="mx-auto max-w-5xl">
      <h3 className="text-2xl font-bold md:text-4xl">What I use them for</h3>
      <dl className="mt-10 divide-y divide-white/10 border-y border-white/10">
        {SKILL_GROUPS.map((group) => (
          <div key={group.title} className="grid gap-4 py-6 md:grid-cols-[17rem_1fr] md:gap-10 md:py-7">
            <dt>
              <span className="text-lg font-semibold text-[#9fd8ff]">{group.title}</span>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{group.note}</p>
            </dt>
            <dd className="flex flex-wrap content-center gap-x-6 gap-y-4">
              {group.skills.map((name) => (
                <span key={name} className="flex items-center gap-2.5">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={SKILLS[name].icon} alt="" width={28} height={28} loading="lazy" className="size-7 rounded-md bg-[#eef3f7] object-contain p-1" />
                  {SKILLS[name].label}
                </span>
              ))}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  </SectionWrapper>
);

export default SkillGroups;
