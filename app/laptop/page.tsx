import Carousel2 from "@/components/Carousel2";
import ProductGrid, { GridItem } from "@/components/ProductGird";
import { getProductsByCategory } from "@/lib/products";

const carouselData = [
  {
    id: 1,
    src: "/laptop-banner.jpg",
    alt: "Apple Laptops",
    title: "MacBook",
    subtitle: "Power Meets Portability",
  },
  {
    id: 2,
    src: "/best_seller-banner.jpg",
    alt: "Gaming Laptops",
    title: "Gaming",
    subtitle: "Engineered for Victory",
  },
  {
    id: 3,
    src: "/headphone-banner.jpg",
    alt: "Creator Laptops",
    title: "Creator",
    subtitle: "Unleash Your Vision",
  },
];

const LaptopPage = () => {
  const laptops = getProductsByCategory("laptop");

  const laptopGrid: GridItem[] = laptops.map((p) => ({
    type: "product",
    id: p.id,
    image: p.image,
    name: p.name,
    desc: p.description.slice(0, 60) + "…",
    price: p.price,
  }));



  return (
    <div>
  
      <section className="flex flex-col items-center mt-40">
        <h2 className="mb-10 text-2xl md:text-5xl font-bold text-dark text-center font-sans">
          All Laptops
        </h2>
        <ProductGrid items={laptopGrid} />
      </section>
    </div>
  );
};

export default LaptopPage;
