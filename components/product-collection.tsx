"use client";

import Image from "next/image";
import { useDeferredValue, useState, useTransition } from "react";
import { ArrowRightIcon } from "@/components/icons";
import { categories, products, type ProductCategory } from "@/lib/products";
import { createWhatsAppUrl } from "@/lib/site";

export function ProductCollection() {
  const [activeCategory, setActiveCategory] = useState<ProductCategory>("All");
  const [isPending, startTransition] = useTransition();
  const deferredCategory = useDeferredValue(activeCategory);
  const filteredProducts =
    deferredCategory === "All"
      ? products
      : products.filter((product) => product.category === deferredCategory);

  const selectCategory = (category: ProductCategory) => {
    startTransition(() => setActiveCategory(category));
  };

  return (
    <>
      <div className="filters" role="group" aria-label="Filter products by category">
        {categories.map((category) => (
          <button
            key={category}
            className={activeCategory === category ? "filter-active" : ""}
            type="button"
            aria-pressed={activeCategory === category}
            onClick={() => selectCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>

      <p className="sr-only" aria-live="polite">
        Showing {filteredProducts.length} product{filteredProducts.length === 1 ? "" : "s"} in{" "}
        {deferredCategory}.
      </p>

      <div className={`product-grid ${isPending ? "is-updating" : ""}`}>
        {filteredProducts.map((product) => (
          <article className="product-card" key={product.name}>
            <div className="product-image">
              <Image
                src={product.image}
                alt={product.alt}
                fill
                sizes="(max-width: 680px) 100vw, (max-width: 1040px) 50vw, 33vw"
              />
              <span className="category-label">{product.category}</span>
              {product.badge ? <span className="product-badge">{product.badge}</span> : null}
            </div>
            <div className="product-card-body">
              <h3>{product.name}</h3>
              <p>{product.description}</p>
              <a
                className="text-link"
                href={createWhatsAppUrl(product.name)}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Enquire about ${product.name} on WhatsApp`}
              >
                Enquire on WhatsApp
                <ArrowRightIcon width={18} height={18} />
              </a>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
