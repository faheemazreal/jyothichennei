import { Link } from "react-router-dom";
import womensCollection from "@/assets/womens-collection.jpg";
import mensCollection from "@/assets/mens-collection.jpg";
import festiveCollection from "@/assets/festive-collection.jpg";

const collections = [
  {
    title: "Women's Wear",
    image: womensCollection,
    link: "/collections/women"
  },
  {
    title: "Men's Wear",
    image: mensCollection,
    link: "/collections/men"
  },
  {
    title: "Festive Edit",
    image: festiveCollection,
    link: "/shop"
  }
];

export const Collections = () => {
  return (
    <section className="container mx-auto px-4 py-16">
      <h2 className="text-4xl font-playfair font-bold text-center mb-12">
        Featured Collections
      </h2>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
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
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
            <div className="absolute bottom-0 left-0 right-0 p-6">
              <h3 className="text-2xl font-playfair font-semibold text-white">
                {collection.title}
              </h3>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
};
