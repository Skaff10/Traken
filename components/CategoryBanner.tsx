import Image from "next/image";
import Link from "next/link";

const categories = [
  { name: "Best Seller", image: "/best_seller-banner.jpg", href: "/" },
  { name: "Laptop", image: "/laptop-banner.jpg", href: "/laptop" },
  { name: "Accessories", image: "/headphone-banner.jpg", href: "/accessories" },
  { name: "Mobile", image: "/mobile-banner.jpg", href: "/phone" },
];

const CategoryBanner = () => {
  return (
    <div className="grid grid-cols-2 gap-3 w-full px-4 md:flex md:gap-3">
      {categories.map((cat) => (
        <Link
          key={cat.name}
          href={cat.href}
          className="relative flex-1 h-24 rounded-2xl overflow-hidden cursor-pointer group"
        >
          <Image
            src={cat.image}
            alt={cat.name}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-black/30" />
          <span className="absolute bottom-3 left-3 text-white font-bold text-lg leading-tight drop-shadow">
            {cat.name}
          </span>
        </Link>
      ))}
    </div>
  );
};

export default CategoryBanner;
