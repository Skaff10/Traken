import Carousel2 from "@/components/Carousel2";
import ProductGrid, { GridItem } from "@/components/ProductGird";
import { getProductsByBrand } from "@/lib/products";

const carouselData = [
  {
    id: 1,
    src: "/category/iphone.jpg",
    alt: "Apple",
    title: "Apple",
    subtitle: "Luxury in Hand",
  },
  {
    id: 2,
    src: "/category/samsung.jpg",
    alt: "Samsung Phone",
    title: "Samsung",
    subtitle: "Power and Innovation",
  },
  {
    id: 3,
    src: "/category/google.jpg",
    alt: "Google Phone",
    title: "Google",
    subtitle: "Pure Brilliance",
  },
];

function toGridItems(
  products: ReturnType<typeof getProductsByBrand>,
  lifestyleImage: string,
  lifestyleAlt: string
): GridItem[] {
  const items: GridItem[] = products.map((p) => ({
    type: "product",
    id: p.id,
    image: p.image,
    name: p.name,
    desc: p.description.slice(0, 60) + "…",
    price: p.price,
  }));
  // Insert lifestyle card at position 2 (3rd slot)
  items.splice(2, 0, {
    type: "lifestyle",
    image: lifestyleImage,
    alt: lifestyleAlt,
  });
  return items;
}

const PhonePage = () => {
  const iPhones = toGridItems(
    getProductsByBrand("Apple").filter((p) => p.category === "phone"),
    "/images/Iphone/ip16.jpg",
    "iPhone lifestyle shot"
  );

  const samsungPhones = toGridItems(
    getProductsByBrand("Samsung"),
    "/images/samsung/zflip.jpg",
    "Galaxy Z Flip lifestyle shot"
  );

  const pixelPhones = toGridItems(
    getProductsByBrand("Google"),
    "/images/pixel/px7.jpg",
    "Pixel lifestyle shot"
  );

  return (
    <div>
      <section className="flex flex-col items-center justify-center mt-40">
        <h2 className="mb-10 text-2xl md:text-5xl font-bold text-dark text-center font-sans">
          Shop Smartphones
        </h2>
        <Carousel2 items={carouselData} />
      </section>

      <section className="flex flex-col items-center">
        <h2 className="mb-10 text-2xl md:text-5xl font-bold text-dark text-center font-sans">
          Apple
        </h2>
        <ProductGrid items={iPhones} />
      </section>

      <section className="flex flex-col items-center">
        <h2 className="mb-10 text-2xl md:text-5xl font-bold text-dark text-center font-sans">
          Samsung
        </h2>
        <ProductGrid items={samsungPhones} />
      </section>

      <section className="flex flex-col items-center">
        <h2 className="mb-10 text-2xl md:text-5xl font-bold text-dark text-center font-sans">
          Google
        </h2>
        <ProductGrid items={pixelPhones} />
      </section>
    </div>
  );
};

export default PhonePage;
