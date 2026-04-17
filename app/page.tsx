import Image from "next/image";
import Link from "next/link";

import { formatMoney } from "@/lib/shopify/format";
import { getProducts } from "@/lib/shopify";
import DemoOne from "@/components/ui/demo";

export const dynamic = "force-dynamic";

export default async function Home() {
  const products = await getProducts();

  return (
    <>
      <section id="home" className="scroll-mt-28">
        <DemoOne />
      </section>

      <main className="mx-auto flex w-full max-w-7xl flex-1 flex-col px-6 py-10 sm:px-10">
        <section className="rounded-3xl border border-cyan-100/20 bg-black/30 px-6 py-8 shadow-[0_0_90px_-35px_#d1f7ff] backdrop-blur-md sm:px-8">
          <div className="mb-4 inline-flex rounded-full border border-pink-300/40 bg-pink-500/10 px-3 py-1 text-xs tracking-[0.18em] text-pink-200">
            HEADLESS STOREFRONT
          </div>
          <h1 className="max-w-3xl text-3xl font-semibold tracking-tight text-cyan-50 sm:text-5xl">
            Neon Catalog for Modern Commerce
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-cyan-100/75 sm:text-base">
            Browse the first ten Shopify products from your Storefront API. Each
            card is rendered server-side with a frosted glass finish and direct
            links to dynamic product pages.
          </p>
        </section>

        {products.length === 0 ? (
          <section className="mt-8 rounded-3xl border border-cyan-100/20 bg-black/35 p-8 text-center backdrop-blur-xl">
            <p className="text-xs tracking-[0.18em] text-cyan-200">NO PRODUCTS</p>
            <h2 className="mt-3 text-2xl font-semibold text-cyan-50">
              Your catalog is currently empty
            </h2>
            <p className="mt-3 text-sm text-cyan-100/75">
              Add products in Shopify Admin and refresh this page.
            </p>
          </section>
        ) : (
          <section id="shop" className="mt-8 scroll-mt-28 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product) => (
              <article
                key={product.id}
                className="group overflow-hidden rounded-3xl border border-cyan-100/15 bg-white/5 shadow-[0_0_50px_-35px_#d1f7ff] backdrop-blur-xl transition hover:-translate-y-1 hover:border-pink-400/40 hover:shadow-[0_0_65px_-30px_#ff2a6d]"
              >
                <div className="relative aspect-[4/3] bg-black/40">
                  {product.imageUrl ? (
                    <Image
                      src={product.imageUrl}
                      alt={product.imageAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover transition duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center text-xs tracking-[0.18em] text-cyan-100/60">
                      NO IMAGE
                    </div>
                  )}
                </div>

                <div className="space-y-4 p-5">
                  <div>
                    <h2 className="text-lg font-medium text-cyan-50">
                      {product.title}
                    </h2>
                    <p className="mt-2 line-clamp-2 text-sm text-cyan-100/70">
                      {product.description || "No description available."}
                    </p>
                  </div>

                  <div className="flex items-center justify-between">
                    <p className="text-sm text-cyan-100">
                      {formatMoney(product.minPrice)}
                    </p>
                    <Link
                      href={`/product/${product.handle}`}
                      className="rounded-full border border-pink-300/50 bg-pink-500/20 px-4 py-2 text-xs font-semibold tracking-[0.12em] text-pink-100 transition hover:bg-[#ff2a6d]"
                    >
                      VIEW PRODUCT
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </section>
        )}

        <section
          id="about"
          className="mt-10 scroll-mt-28 rounded-3xl border border-cyan-100/20 bg-black/30 px-6 py-8 shadow-[0_0_90px_-35px_#d1f7ff] backdrop-blur-md sm:px-8"
        >
          <div className="mb-4 inline-flex rounded-full border border-cyan-200/35 bg-cyan-400/10 px-3 py-1 text-xs tracking-[0.16em] text-cyan-100">
            ABOUT
          </div>
          <h2 className="max-w-3xl text-2xl font-semibold tracking-tight text-cyan-50 sm:text-3xl">
            Built for fast storefront experiments
          </h2>
          <p className="mt-4 max-w-3xl text-sm leading-7 text-cyan-100/75 sm:text-base">
            This project combines Shopify Storefront API with Next.js App Router to deliver server-rendered product data,
            smooth navigation, and a visually rich interface.
          </p>
        </section>
      </main>
    </>
  );
}
