import Image from "next/image";
import Link from "next/link";
import { getPocImages } from "@/utils/data/poc-images";

export default function PocPage() {
  const images = getPocImages();

  return (
    <main className="py-8">
      <div className="mb-8 flex items-center justify-center gap-4">
        <span className="h-[2px] w-16 bg-[#1a1443] sm:w-24" />
        <h1 className="rounded-md bg-[#1a1443] px-5 py-2 text-2xl text-white">POC & Work Gallery</h1>
        <span className="h-[2px] w-16 bg-[#1a1443] sm:w-24" />
      </div>
      <p className="mb-8 text-center text-gray-300">Proofs of concept, work samples, and project images.</p>
      {images.length ? (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {images.map((file) => (
            <a key={file} href={`/poc/${encodeURIComponent(file)}`} target="_blank" rel="noreferrer" className="group overflow-hidden rounded-xl border border-[#1f223c] bg-[#11152c] transition hover:border-violet-500">
              <Image src={`/poc/${encodeURIComponent(file)}`} alt={file.replace(/[-_]/g, " ").replace(/\.[^.]+$/, "")} width={960} height={640} className="aspect-[3/2] h-auto w-full object-cover transition-transform duration-500 group-hover:scale-105" />
              <p className="truncate p-3 text-sm text-gray-200">{file.replace(/[-_]/g, " ").replace(/\.[^.]+$/, "")}</p>
            </a>
          ))}
        </div>
      ) : (
        <p className="text-center text-gray-300">Add images to <code>public/poc</code> to show them here.</p>
      )}
      <div className="mt-10 flex justify-center">
        <Link href="/#poc" className="rounded-full bg-gradient-to-r from-pink-500 to-violet-600 px-6 py-3 text-sm font-semibold uppercase text-white">Back to portfolio</Link>
      </div>
    </main>
  );
}