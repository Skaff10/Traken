import Image from "next/image";
const categories = [
  { name: "Best Seller", image: "/best_seller-banner.jpg" },
  { name: "Laptop", image: "/laptop-banner.jpg" },
  { name: "Accessories", image: "/headphone-banner.jpg" },
  { name: "Mobile", image: "/mobile-banner.jpg" },
];

const CategoryBanner = () => {
  return (
    <div className="grid grid-cols-2 gap-3 w-full px-4 md:flex md:gap-3">
      {categories.map((cat) => (
        <div
          key={cat.name}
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
        </div>
      ))}
    </div>
  );
};

export default CategoryBanner;
