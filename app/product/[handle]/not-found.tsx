import Link from "next/link";

export default function ProductNotFound() {
  return (
    <main className="mx-auto flex w-full max-w-3xl flex-1 items-center justify-center px-6 py-16 text-center sm:px-10">
      <section className="w-full rounded-3xl border border-cyan-100/20 bg-black/35 p-8 backdrop-blur-xl">
        <p className="text-xs tracking-[0.2em] text-cyan-200">404 PRODUCT</p>
        <h1 className="mt-3 text-2xl font-semibold text-cyan-50">
          This product could not be found
        </h1>
        <p className="mt-3 text-sm text-cyan-100/75">
          The handle may be invalid or the product is not available.
        </p>
        <Link
          href="/"
          className="mt-6 inline-flex rounded-full border border-pink-300/50 bg-pink-500/20 px-5 py-2 text-sm font-semibold tracking-[0.1em] text-pink-100 transition hover:bg-[#ff2a6d]"
        >
          BACK TO HOME
        </Link>
      </section>
    </main>
  );
}
