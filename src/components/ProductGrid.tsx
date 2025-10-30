import { useQuery } from "@tanstack/react-query";
import { fetchProducts } from "@/lib/shopify";
import { ProductCard } from "./ProductCard";
import { Loader2 } from "lucide-react";

interface ProductGridProps {
  limit?: number;
}

export const ProductGrid = ({ limit = 8 }: ProductGridProps) => {
  const { data: products, isLoading } = useQuery({
    queryKey: ['products', limit],
    queryFn: () => fetchProducts(limit),
  });

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 className="h-8 w-8 animate-spin text-accent" />
      </div>
    );
  }

  if (!products || products.length === 0) {
    return (
      <div className="text-center py-20">
        <h3 className="text-2xl font-playfair font-semibold mb-4">No Products Found</h3>
        <p className="text-muted-foreground">
          Create your first product by telling us what you'd like to sell and the price!
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {products.map((product) => (
        <ProductCard key={product.node.id} product={product} />
      ))}
    </div>
  );
};
