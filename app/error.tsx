"use client";

export default function HomeError({
  error,
  reset,
}: {
  error: Error;
  reset: () => void;
}) {
  return (
    <main className="mx-auto flex w-full max-w-3xl flex-1 items-center justify-center px-6 py-16 text-center sm:px-10">
      <section className="w-full rounded-3xl border border-pink-300/30 bg-black/35 p-8 backdrop-blur-xl">
        <p className="text-xs tracking-[0.2em] text-pink-200">STOREFRONT ERROR</p>
        <h1 className="mt-3 text-2xl font-semibold text-cyan-50">
          Failed to load products from Shopify
        </h1>
        <p className="mt-3 text-sm text-cyan-100/75">{error.message}</p>
        <button
          onClick={reset}
          className="mt-6 rounded-full border border-pink-300/50 bg-pink-500/20 px-5 py-2 text-sm font-semibold tracking-[0.1em] text-pink-100 transition hover:bg-[#ff2a6d]"
        >
          RETRY
        </button>
      </section>
    </main>
  );
}
