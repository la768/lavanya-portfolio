// @flow strict
import { getPocImages } from "@/utils/data/poc-images";
import Image from "next/image";
import Link from "next/link";
import Marquee from "react-fast-marquee";

function Blog() {
  const images = getPocImages();

  return (
    <div id='poc' className="relative z-50 border-t my-12 lg:my-24 border-[#25213b]">
      <div className="w-[100px] h-[100px] bg-violet-100 rounded-full absolute top-6 left-[42%] translate-x-1/2 filter blur-3xl  opacity-20"></div>

      <div className="flex justify-center -translate-y-[1px]">
        <div className="w-3/4">
          <div className="h-[1px] bg-gradient-to-r from-transparent via-violet-500 to-transparent  w-full" />
        </div>
      </div>

      <div className="flex justify-center my-5 lg:py-8">
        <div className="flex  items-center">
          <span className="w-24 h-[2px] bg-[#1a1443]"></span>
          <span className="bg-[#1a1443] w-fit text-white p-2 px-5 text-xl rounded-md">
            POC
          </span>
          <span className="w-24 h-[2px] bg-[#1a1443]"></span>
        </div>
      </div>

      {images.length ? (
        <Marquee gradient={false} speed={55} pauseOnHover pauseOnClick>
          {images.map((file) => (
            <a key={file} href={`/poc/${encodeURIComponent(file)}`} target="_blank" rel="noreferrer" aria-label={`Open POC image ${file}`} className="group mx-4 block h-56 w-80 overflow-hidden rounded-xl border border-[#1f223c] bg-[#11152c] transition-all duration-300 hover:scale-105 hover:border-violet-500 sm:h-72 sm:w-[26rem]">
              <Image src={`/poc/${encodeURIComponent(file)}`} alt={file.replace(/[-_]/g, " ").replace(/\.[^.]+$/, "")} width={832} height={576} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
            </a>
          ))}
        </Marquee>
      ) : (
        <div className="mx-auto max-w-2xl rounded-xl border border-[#1f223c] bg-[#11152c] p-8 text-center text-gray-300">
          Add your work and project images to <code className="text-[#16f2b3]">public/poc</code> to show them in this moving gallery.
        </div>
      )}
      {images.length > 0 && (
        <div className="mt-8 flex justify-center">
          <Link href="/poc" className="flex items-center gap-2 rounded-full bg-gradient-to-r from-pink-500 to-violet-600 px-6 py-3 text-sm font-semibold uppercase tracking-wider text-white transition-all hover:gap-4">
            View More <span aria-hidden="true">→</span>
          </Link>
        </div>
      )}
    </div>
  );
};

export default Blog;