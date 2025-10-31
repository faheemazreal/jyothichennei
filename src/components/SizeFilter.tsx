import { Button } from "./ui/button";

interface SizeFilterProps {
  selectedSizes: string[];
  onSizeToggle: (size: string) => void;
}

const sizes = ["XS", "S", "M", "L", "XL", "2XL", "3XL", "4XL", "5XL", "6XL", "7XL"];

export const SizeFilter = ({ selectedSizes, onSizeToggle }: SizeFilterProps) => {
  return (
    <div className="mb-8">
      <h3 className="text-sm font-medium mb-4">Select your size for quicker browsing:</h3>
      <div className="flex flex-wrap gap-3">
        {sizes.map((size) => (
          <Button
            key={size}
            variant={selectedSizes.includes(size) ? "default" : "outline"}
            onClick={() => onSizeToggle(size)}
            className="rounded-full min-w-[60px] h-10"
          >
            {size}
          </Button>
        ))}
      </div>
    </div>
  );
};
