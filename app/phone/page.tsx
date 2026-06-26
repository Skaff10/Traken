import Carousel2 from "@/components/Carousel2";
import ProductGrid, { GridItem } from "@/components/ProductGird";
const page = () => {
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
      subtitle: "Power and innovation",
    },
    {
      id: 3,
      src: "/category/google.jpg",
      alt: "Google Phone",
      title: "Google",
      subtitle: "Pure Brilliance",
    },
  ];
  const samsungPhones: GridItem[] = [
    {
      type: "product",
      image: "/images/samsung/s23.jpg",
      name: "Galaxy S23",
      desc: "6.1-inch | Snapdragon 8 Gen 2",
      
    },
    {
      type: "product",
      image: "/images/samsung/s24.jpg",
      name: "Galaxy S24",
      desc: "6.2-inch | Snapdragon 8 Gen 3",
   
    },
    {
      type: "lifestyle",
      image: "/images/samsung/zflip.jpg",
      alt: "Galaxy Z Flip lifestyle shot",
    },
    {
      type: "product",
      image: "/images/samsung/zflip4.jpg",
      name: "Galaxy Z Flip 4",
      desc: "6.7-inch Foldable | Compact",
 
    },
    {
      type: "product",
      image: "/images/samsung/zfold3.jpg",
      name: "Galaxy Z Fold 3",
      desc: "7.6-inch Foldable | S Pen",

    },
  ];

  const pixelPhones: GridItem[] = [
    {
      type: "product",
      image: "/images/pixel/pix10pro.jpg",
      name: "Pixel 10 Pro",
      desc: "6.3-inch | Tensor G5 | Pro Camera",

    },
    {
      type: "product",
      image: "/images/pixel/px6.jpg",
      name: "Pixel 6",
      desc: "6.4-inch | Tensor G1",
     
    },
    {
      type: "lifestyle",
      image: "/images/pixel/px7.jpg",
      alt: "Pixel 7 lifestyle shot",
    },
    {
      type: "product",
      image: "/images/pixel/px9.jpg",
      name: "Pixel 9",
      desc: "6.3-inch | Tensor G4",
   
    },
    {
      type: "product",
      image: "/images/pixel/px10.jpg",
      name: "Pixel 10",
      desc: "6.3-inch | Tensor G5",

    },
  ];
  const iPhones: GridItem[] = [
    {
      type: "product",
      image: "/images/Iphone/ip13.jpg",
      name: "iPhone 13",
      desc: "6.1-inch | A15 Bionic",

    },
    {
      type: "product",
      image: "/images/Iphone/ip14.jpg",
      name: "iPhone 14",
      desc: "6.1-inch | A15 Bionic",

    },
    {
      type: "lifestyle",
      image: "/images/Iphone/ip16.jpg",
      alt: "iPhone 15 lifestyle shot",
    },
   
    {
      type: "product",
      image: "/images/Iphone/ip16pro.jpg",
      name: "iPhone 16 Pro",
      desc: "6.3-inch | A18 Pro | Titanium",

    },
    {
      type: "product",
      image: "/images/Iphone/ip17.jpg",
      name: "iPhone 17 Pro Max",
      desc: "6.1-inch | A19 | All-new design",

    },
  ];
  return (
    <div>
      <section className="flex flex-col  items-center justify-center mt-40">
        <h2 className="mb-10 text-2xl md:text-5xl font-bold text-dark  text-center font-sans">
          Shop Smartphones
        </h2>
        <Carousel2 items={carouselData} />
      </section>

      <section className="flex flex-col items-center">
        <h2 className="mb-10 text-2xl md:text-5xl font-bold text-dark  text-center font-sans">
          Apple
        </h2>
        <ProductGrid items={iPhones} />
      </section>

      <section className="flex flex-col items-center">
        <h2 className="mb-10 text-2xl md:text-5xl font-bold text-dark  text-center font-sans">
          Samsung
        </h2>
        <ProductGrid items={samsungPhones} />
      </section>

      <section className="flex flex-col items-center">
        <h2 className="mb-10 text-2xl md:text-5xl font-bold text-dark  text-center font-sans">
          Google
        </h2>
        <ProductGrid items={pixelPhones} />
      </section>
    </div>
  );
};

export default page;
