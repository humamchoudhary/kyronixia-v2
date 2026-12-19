import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page not found",
  description: "The page you requested does not exist on Kyronixia.",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <div className="shell flex min-h-[65vh] items-center py-28">
      <div className="max-w-[42rem]">
        <p className="legend text-[9px]">404 · no line found</p>
        <h1 className="mt-4 font-display text-[clamp(2.4rem,1.4rem+4vw,4.5rem)] font-black leading-[0.95]">
          That page is not connected.
        </h1>
        <p className="mt-6 max-w-[34rem] text-[1.05rem] leading-relaxed text-ivory-dim">
          The address may have changed, or the page may never have existed. Start at the
          homepage or read the latest notes from the blog.
        </p>
        <div className="mt-9 flex flex-wrap gap-3">
          <Link href="/" className="key px-6 py-3.5 text-[12px]">
            Back to home
          </Link>
          <Link href="/articles" className="key-dark px-6 py-3.5 text-[12px]">
            Read the blog
          </Link>
        </div>
      </div>
    </div>
  );
}
