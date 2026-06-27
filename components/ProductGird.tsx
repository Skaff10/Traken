// components/ProductGrid.tsx
"use client";

import Image from "next/image";

type ProductItem = {
  type: "product";
  image: string;
  name: string;
  desc: string;
};

type LifestyleItem = {
  type: "lifestyle";
  image: string;
  alt?: string;
};

export type GridItem = ProductItem | LifestyleItem;

interface ProductGridProps {
  items: GridItem[];
}
const  ProductGrid = ({ items }: ProductGridProps) => {
  return (
    <section className="w-full flex justify-center px-4 py-10 md:px-10">
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 w-full max-w-[600px] md:max-w-[1560px]">
        {items.map((item, index) =>
          item.type === "lifestyle" ? (
            <LifestyleCard key={index} image={item.image} alt={item.alt} />
          ) : (
            <ProductCard
              key={index}
              image={item.image}
              name={item.name}
              desc={item.desc}
            />
          ),
        )}
      </div>
    </section>
  );
}

import Link from "next/link";

interface ProductCardProps {
  image: string;
  name: string;
  desc: string;
}

function ProductCard({ image, name, desc}: ProductCardProps) {
  return (
    <Link href="/product" className="w-full max-w-[450px] block overflow-hidden hover:shadow-md transition-shadow duration-200 cursor-pointer">
      <div className="relative w-full aspect-9/16 rounded-lg overflow-hidden">
        <Image
          src={image}
          alt={name}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 50vw, 33vw"
        />
      </div>
      <div className="pt-3 pb-2">
        <h3 className="text-base font-bold text-gray-900">{name}</h3>
        <p className="text-sm text-gray-500 mt-0.5">{desc}</p>
      </div>
    </Link>
  );
}

interface LifestyleCardProps {
  image: string;
  alt?: string;
}

function LifestyleCard({ image, alt }: LifestyleCardProps) {
  return (
    <div className="hidden md:block mt-105 rounded-2xl overflow-hidden border border-gray-100 h-full">
      <div className="relative w-full h-full min-h-[280px]">
        <Image
          src={image}
          alt={alt ?? "Product lifestyle photo"}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 50vw, 33vw"
        />
      </div>
    </div>
  );
}

export default ProductGrid;
