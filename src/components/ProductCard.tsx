import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ShopifyProduct } from "@/lib/shopify";
import { useCartStore } from "@/stores/cartStore";
import { toast } from "sonner";

interface ProductCardProps {
  product: ShopifyProduct;
}

export const ProductCard = ({ product }: ProductCardProps) => {
  const addItem = useCartStore(state => state.addItem);
  const { node } = product;

  const handleAddToCart = () => {
    const firstVariant = node.variants.edges[0]?.node;
    if (!firstVariant) return;

    const cartItem = {
      product,
      variantId: firstVariant.id,
      variantTitle: firstVariant.title,
      price: firstVariant.price,
      quantity: 1,
      selectedOptions: firstVariant.selectedOptions
    };
    
    addItem(cartItem);
    toast.success("Added to cart", {
      description: `${node.title} has been added to your cart`,
      position: "top-center"
    });
  };

  const price = parseFloat(node.priceRange.minVariantPrice.amount);
  const currencyCode = node.priceRange.minVariantPrice.currencyCode;
  const image = node.images.edges[0]?.node;

  return (
    <div className="group cursor-pointer">
      <Link to={`/product/${node.handle}`} className="block">
        <div className="aspect-[3/4] overflow-hidden rounded-lg mb-4 bg-secondary/20">
          {image ? (
            <img
              src={image.url}
              alt={image.altText || node.title}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-muted-foreground">
              No Image
            </div>
          )}
        </div>
      </Link>
      
      <div className="space-y-2">
        <Link to={`/product/${node.handle}`}>
          <h3 className="font-playfair font-semibold text-lg group-hover:text-accent transition-smooth">
            {node.title}
          </h3>
        </Link>
        <p className="text-muted-foreground text-sm line-clamp-2">
          {node.description}
        </p>
        <div className="flex items-center justify-between">
          <span className="text-lg font-semibold">
            {currencyCode} {price.toFixed(2)}
          </span>
        </div>
        <Button 
          onClick={handleAddToCart}
          className="w-full bg-accent hover:bg-accent/90"
        >
          Add to Cart
        </Button>
      </div>
    </div>
  );
};
