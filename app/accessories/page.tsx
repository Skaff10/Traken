import Carousel2 from "@/components/Carousel2";
import ProductGrid, { GridItem } from "@/components/ProductGird";
import { getProductsByCategory } from "@/lib/products";

const carouselData = [
  {
    id: 1,
    src: "/headphone-banner.jpg",
    alt: "Audio Accessories",
    title: "Audio",
    subtitle: "Hear Every Detail",
  },
  {
    id: 2,
    src: "/best_seller-banner.jpg",
    alt: "Cases & Protection",
    title: "Cases",
    subtitle: "Protect What Matters",
  },
  {
    id: 3,
    src: "/mobile-banner.jpg",
    alt: "Charging Accessories",
    title: "Charging",
    subtitle: "Stay Powered Up",
  },
];

const AccessoriesPage = () => {
  const accessories = getProductsByCategory("accessory");

  const accessoryGrid: GridItem[] = accessories.map((p) => ({
    type: "product",
    id: p.id,
    image: p.image,
    name: p.name,
    desc: p.description.slice(0, 60) + "…",
    price: p.price,
  }));

 
 

  return (
    <div>
      <section className="flex flex-col items-center mt-50">
        <h2 className="mb-10 text-2xl md:text-5xl font-bold text-dark text-center font-sans">
          Shop Accessories
        </h2>
        <ProductGrid items={accessoryGrid} />
      </section>
    </div>
  );
};

export default AccessoriesPage;
