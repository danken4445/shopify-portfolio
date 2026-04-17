import Image from "next/image";
import { notFound } from "next/navigation";

import { formatMoney } from "@/lib/shopify/format";
import { getProduct } from "@/lib/shopify";

export const dynamic = "force-dynamic";

type ProductPageProps = {
  params: Promise<{
    handle: string;
  }>;
};

export default async function ProductPage({ params }: ProductPageProps) {
  const { handle } = await params;
  const product = await getProduct(handle);

  if (!product) {
    notFound();
  }

  const primaryImage = product.images[0];

  return (
    <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col px-6 py-10 sm:px-10">
      <section className="grid gap-8 rounded-3xl border border-cyan-100/20 bg-black/35 p-6 shadow-[0_0_90px_-38px_#d1f7ff] backdrop-blur-xl md:grid-cols-2 md:p-8">
        <div className="relative aspect-square overflow-hidden rounded-2xl border border-cyan-100/20 bg-black/40">
          {primaryImage ? (
            <Image
              src={primaryImage.url}
              alt={primaryImage.alt}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
              priority
            />
          ) : (
            <div className="flex h-full items-center justify-center text-xs tracking-[0.18em] text-cyan-100/60">
              NO IMAGE
            </div>
          )}
        </div>

        <div className="flex flex-col">
          <div className="mb-4 inline-flex w-fit rounded-full border border-pink-300/40 bg-pink-500/10 px-3 py-1 text-xs tracking-[0.18em] text-pink-200">
            PRODUCT DETAIL
          </div>
          <h1 className="text-3xl font-semibold tracking-tight text-cyan-50 sm:text-4xl">
            {product.title}
          </h1>
          <p className="mt-4 leading-7 text-cyan-100/75">
            {product.description || "No description available for this product."}
          </p>

          <p className="mt-6 text-xl font-semibold text-cyan-100">
            {formatMoney(product.minPrice)}
          </p>

          <div className="mt-6 rounded-2xl border border-cyan-100/15 bg-white/5 p-4">
            <h2 className="mb-3 text-sm tracking-[0.14em] text-cyan-100/80">
              VARIANTS
            </h2>
            {product.variants.length === 0 ? (
              <p className="text-sm text-cyan-100/70">No variants available.</p>
            ) : (
              <ul className="space-y-2">
                {product.variants.map((variant) => (
                  <li
                    key={variant.id}
                    className="flex items-center justify-between rounded-xl border border-cyan-100/10 bg-black/20 px-3 py-2"
                  >
                    <div className="flex items-center gap-2">
                      <span className="text-sm text-cyan-100">{variant.title}</span>
                      {!variant.availableForSale && (
                        <span className="rounded-full border border-pink-300/30 bg-pink-500/20 px-2 py-0.5 text-[10px] tracking-[0.08em] text-pink-100">
                          SOLD OUT
                        </span>
                      )}
                    </div>
                    <span className="text-sm text-pink-100">
                      {formatMoney(variant.price)}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
