// @flow strict

import { certifications } from "@/utils/data/certifications";
import Image from "next/image";
import { BsPersonWorkspace } from "react-icons/bs";
import GlowCard from "../../helper/glow-card";
import Link from "next/link";

function Certifications() {
  return (
    <section id="certifications" className="relative z-50 border-t my-12 lg:my-24 border-[#25213b]">
      <Image src="/section.svg" alt="" width={1572} height={795} className="absolute top-0 -z-10" />
      <div className="flex justify-center my-5 lg:py-8">
        <div className="flex items-center">
          <span className="w-12 sm:w-24 h-[2px] bg-[#1a1443]"></span>
          <h2 className="bg-[#1a1443] w-fit text-white p-2 px-5 text-xl rounded-md">Certifications</h2>
          <span className="w-12 sm:w-24 h-[2px] bg-[#1a1443]"></span>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {certifications.map((certification) => (
          <GlowCard key={certification.id} identifier={`certification-${certification.id}`}>
            <div className="p-3 relative h-full text-white">
              <Image src="/blur-23.svg" alt="" width={1080} height={200} className="absolute bottom-0 opacity-80" />
              <p className="relative text-center text-xs sm:text-sm text-[#16f2b3]">{certification.duration}</p>
              <div className="relative flex items-center gap-4 px-3 py-5">
                {certification.image && (
                  <Link href={`/view?image=${encodeURIComponent(certification.image)}`} aria-label={`View ${certification.title} certificate`} className="relative z-10 shrink-0 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16f2b3]">
                    <Image src={certification.image} alt={`${certification.title} certificate`} width={96} height={72} className="h-16 w-20 rounded object-cover sm:h-20 sm:w-24" />
                  </Link>
                )}
                <BsPersonWorkspace className="shrink-0 text-violet-500" size={32} />
                <div>
                  <h3 className="text-base sm:text-lg mb-2 font-medium uppercase">{certification.title}</h3>
                  <p className="text-sm sm:text-base">{certification.institution}</p>
                </div>
              </div>
            </div>
          </GlowCard>
        ))}
      </div>
    </section>
  );
}

export default Certifications;