export default function ProductLoading() {
  return (
    <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col px-6 py-10 sm:px-10">
      <section className="grid gap-8 rounded-3xl border border-cyan-100/20 bg-black/35 p-6 backdrop-blur-xl md:grid-cols-2 md:p-8">
        <div className="aspect-square animate-pulse rounded-2xl bg-cyan-100/10" />
        <div className="space-y-4">
          <div className="h-5 w-40 animate-pulse rounded-full bg-pink-300/20" />
          <div className="h-10 w-3/4 animate-pulse rounded bg-cyan-100/15" />
          <div className="h-4 animate-pulse rounded bg-cyan-100/10" />
          <div className="h-4 w-2/3 animate-pulse rounded bg-cyan-100/10" />
          <div className="h-7 w-40 animate-pulse rounded bg-cyan-100/15" />
        </div>
      </section>
    </main>
  );
}
