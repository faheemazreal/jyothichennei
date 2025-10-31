import { Link } from "react-router-dom";
import redSilkSaree from "@/assets/products/red-silk-saree.jpg";
import orangeSalwar from "@/assets/products/orange-salwar-kameez.jpg";
import redLehenga from "@/assets/products/red-bridal-lehenga.jpg";
import blackPalazzo from "@/assets/products/black-palazzo-set.jpg";
import royalBlueKurti from "@/assets/products/royal-blue-kurti.jpg";

const collections = [
  {
    title: "Sarees",
    description: "Elegant silk and designer sarees",
    image: redSilkSaree,
    link: "/collections/sarees"
  },
  {
    title: "Salwar Kameez",
    description: "Traditional and contemporary suits",
    image: orangeSalwar,
    link: "/collections/salwar-kameez"
  },
  {
    title: "Lehenga Choli",
    description: "Bridal and festive lehengas",
    image: redLehenga,
    link: "/collections/lehenga"
  },
  {
    title: "Palazzo Sets",
    description: "Comfortable and stylish palazzo sets",
    image: blackPalazzo,
    link: "/collections/palazzo-sets"
  },
  {
    title: "Designer Kurtis",
    description: "Trendy and elegant kurtis",
    image: royalBlueKurti,
    link: "/collections/kurtis"
  }
];

export const Collections = () => {
  return (
    <section className="container mx-auto px-4 py-16">
      <h2 className="text-4xl font-playfair font-bold text-center mb-12">
        Shop by Collection
      </h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
        {collections.map((collection, index) => (
          <Link
            key={index}
            to={collection.link}
            className="group relative overflow-hidden rounded-lg aspect-[3/4] hover-lift"
          >
            <img
              src={collection.image}
              alt={collection.title}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
            <div className="absolute bottom-0 left-0 right-0 p-4">
              <h3 className="text-xl font-playfair font-semibold text-white mb-1">
                {collection.title}
              </h3>
              <p className="text-sm text-white/90">{collection.description}</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
};
