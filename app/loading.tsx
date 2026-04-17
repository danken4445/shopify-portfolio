export default function HomeLoading() {
  return (
    <main className="mx-auto flex w-full max-w-7xl flex-1 flex-col px-6 py-10 sm:px-10">
      <section className="rounded-3xl border border-cyan-100/20 bg-black/30 px-6 py-8 backdrop-blur-md sm:px-8">
        <div className="h-5 w-44 animate-pulse rounded-full bg-pink-300/20" />
        <div className="mt-4 h-10 w-full max-w-2xl animate-pulse rounded-xl bg-cyan-100/15" />
        <div className="mt-4 h-4 w-full max-w-3xl animate-pulse rounded bg-cyan-100/10" />
      </section>

      <section className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, index) => (
          <div
            key={index}
            className="overflow-hidden rounded-3xl border border-cyan-100/15 bg-white/5 backdrop-blur-xl"
          >
            <div className="aspect-[4/3] animate-pulse bg-cyan-100/10" />
            <div className="space-y-3 p-5">
              <div className="h-5 animate-pulse rounded bg-cyan-100/15" />
              <div className="h-4 animate-pulse rounded bg-cyan-100/10" />
              <div className="h-4 w-1/2 animate-pulse rounded bg-cyan-100/10" />
            </div>
          </div>
        ))}
      </section>
    </main>
  );
}
