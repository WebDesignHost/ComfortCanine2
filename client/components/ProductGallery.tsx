import { memo } from "react";

interface Image {
  id: string;
  src: string;
  alt: string;
}

interface ProductGalleryProps {
  images?: Image[];
}

function ProductGallery({
  images = [
    {
      id: "1",
      src: "/jar.png",
      alt: "Product jar",
    },
  ],
}: ProductGalleryProps) {
  const mainImage = images[0];

  return (
    <div className="w-full" role="region" aria-label="Product image gallery">
      {/* Main Image */}
      <div
        className="bg-card rounded-2xl overflow-hidden aspect-square flex items-center justify-center shadow-lg ring-1 ring-border/50 w-full max-w-full"
        role="img"
        aria-label={mainImage?.alt || "Product image"}
      >
        {mainImage && (
          <img
            src={mainImage.src}
            alt={mainImage.alt}
            loading="eager"
            className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
          />
        )}
      </div>
    </div>
  );
}

export default memo(ProductGallery);
