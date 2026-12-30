import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

const allowedImagePath = /^\/(?:poc|certificates)\/[a-zA-Z0-9._%() -]+\.(?:avif|gif|jpe?g|png|webp)$/i;

export async function generateMetadata({ searchParams }) {
  const params = await searchParams;
  const image = typeof params.image === "string" ? params.image : "";
  if (!allowedImagePath.test(image)) return { title: "Portfolio image | Lavanya A" };

  return {
    title: "Portfolio image | Lavanya A",
    description: "A project and portfolio image by Lavanya A.",
    openGraph: {
      title: "Portfolio image | Lavanya A",
      description: "A project and portfolio image by Lavanya A.",
      images: [{ url: image, alt: "Portfolio image by Lavanya A" }],
      type: "website",
    },
  };
}

export default async function ImageViewerPage({ searchParams }) {
  const params = await searchParams;
  const image = typeof params.image === "string" ? params.image : "";
  if (!allowedImagePath.test(image)) notFound();

  const title = decodeURIComponent(image.split("/").pop()).replace(/[-_]/g, " ").replace(/\.[^.]+$/, "");

  return (
    <main className="mx-auto flex min-h-[70vh] max-w-5xl flex-col items-center justify-center gap-6 py-10">
      <div className="flex w-full items-center justify-between gap-4">
        <h1 className="truncate text-lg font-semibold text-white sm:text-2xl">{title}</h1>
        <Link href="/" className="shrink-0 rounded-full bg-gradient-to-r from-pink-500 to-violet-600 px-5 py-2 text-sm font-semibold text-white">Back to portfolio</Link>
      </div>
      <Image src={image} alt={title} width={1600} height={1200} priority unoptimized className="max-h-[75vh] w-auto max-w-full rounded-xl object-contain" />
    </main>
  );
}