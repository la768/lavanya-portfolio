import Image from "next/image";
import Link from "next/link";
import { skillsData } from "@/utils/data/skills";
import { skillsImage } from "@/utils/skill-image";

export default function SkillsPage() {
  return (
    <main className="py-8">
      <div className="mb-8 flex items-center justify-center gap-4">
        <span className="h-[2px] w-16 bg-[#1a1443] sm:w-24" />
        <h1 className="rounded-md bg-[#1a1443] px-5 py-2 text-2xl text-white">All Skills</h1>
        <span className="h-[2px] w-16 bg-[#1a1443] sm:w-24" />
      </div>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
        {skillsData.map((skill, id) => {
          const icon = skillsImage(skill);
          return (
            <div key={`${skill}-${id}`} className="flex min-h-32 flex-col items-center justify-center gap-3 rounded-lg border border-[#1f223c] bg-[#11152c] p-5 text-center transition hover:scale-105 hover:border-violet-500">
              {icon?.src ? (
                <Image src={icon.src} alt="" width={40} height={40} className="h-10 w-10 object-contain" />
              ) : (
                <span aria-hidden="true" className="flex h-10 min-w-10 items-center justify-center rounded-md border border-violet-500/60 bg-violet-500/15 px-2 text-sm font-bold text-[#16f2b3]">{skill.split(/\s+/).slice(0, 2).map((word) => word[0]).join("").toUpperCase()}</span>
              )}
              <span className="text-sm text-white sm:text-base">{skill}</span>
            </div>
          );
        })}
      </div>
      <div className="mt-10 flex justify-center">
        <Link href="/#skills" className="rounded-full bg-gradient-to-r from-pink-500 to-violet-600 px-6 py-3 text-sm font-semibold uppercase text-white">Back to portfolio</Link>
      </div>
    </main>
  );
}