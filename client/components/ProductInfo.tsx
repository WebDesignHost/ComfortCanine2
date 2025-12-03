import { useState, useMemo, memo, useCallback, type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { Check, Star, Truck } from "lucide-react";
import EmailCaptureModal from "@/components/EmailCaptureModal";

interface PricingOption {
  id: string;
  label: string;
  badge?: string;
  quantity: number;
  pricePerUnit: number;
  totalPrice: number;
  originalPrice?: number;
  freeShipping?: boolean;
}

interface ProductInfoProps {
  title?: string;
  rating?: number;
  reviewCount?: number;
  description?: string;
  benefits?: string[];
  pricingOptions?: PricingOption[];
  selectedOption?: string;
  onOptionSelect?: (optionId: string) => void;
  renderAfterFirstParagraph?: () => ReactNode;
}

function ProductInfo({
  title = "If Your Dog Hesitates at the First Stair, Read This.",
  rating = 4.8,
  reviewCount = 2100,
  description =
    "A daily chew that turns morning stiffness into smooth strides in 2–4 weeks—with a taste your dog will beg for.\n\nInspired by veterinary joint protocols, CouchJump™ works in harmony with your dog's body to restore natural cushioning and lubrication that age and wear have depleted. With consistent daily use, it helps improve flexibility, comfort, and energy, leaving your dog moving easier, playing longer, and acting like their old self again.",
  benefits = [
    "Easier Stairs & Jumps – No more lifting or hesitation",
    "Longer, Happier Walks – Energy and playfulness return",
    "Old Self Moments Back – Zoomies, fetch, and couch cuddles",
  ],
  pricingOptions = [
    {
      id: "1",
      label: "Starter Pack",
      quantity: 1,
      pricePerUnit: 49.99,
      totalPrice: 49.99,
    },
    {
      id: "2",
      label: "Most Popular",
      badge: "SAVE 15%",
      quantity: 2,
      pricePerUnit: 84.99,
      totalPrice: 84.99,
      originalPrice: 99.98,
      freeShipping: true,
    },
    {
      id: "3",
      label: "Best Value",
      badge: "SAVE 20%",
      quantity: 3,
      pricePerUnit: 119.99,
      totalPrice: 119.99,
      originalPrice: 149.97,
      freeShipping: true,
    },
  ],
  selectedOption: selectedOptionProp,
  onOptionSelect: onOptionSelectProp,
  renderAfterFirstParagraph,
}: ProductInfoProps) {
  const [internalSelectedOption, setInternalSelectedOption] = useState(pricingOptions[1]?.id);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Use prop if provided, otherwise use internal state
  const currentSelectedOption = selectedOptionProp ?? internalSelectedOption;
  const handleOptionSelect = onOptionSelectProp ?? ((optionId: string) => {
    setInternalSelectedOption(optionId);
  });

  const selected = pricingOptions.find((opt) => opt.id === currentSelectedOption);

  const descriptionParagraphs = useMemo(
    () => description.split("\n\n"),
    [description]
  );

  const maxStars = 5;

  return (
    <div className="space-y-8">
      {/* Rating */}
      <div className="flex items-center gap-2" role="group" aria-label="Product rating">
        <div className="flex" role="img" aria-label={`${rating} out of ${maxStars} stars`}>
          {Array.from({ length: maxStars }, (_, i) => (
            <Star
              key={i}
              className="w-4 h-4 fill-accent text-accent"
              strokeWidth={0}
              aria-hidden="true"
            />
          ))}
        </div>
        <span className="font-semibold text-foreground">
          {rating} | {reviewCount.toLocaleString()} Reviews
        </span>
      </div>

      {/* Title */}
      <header>
        <h1 className="text-3xl md:text-4xl font-bold text-primary mb-4 tracking-tight leading-tight">
          {title}
        </h1>
        <div className="text-lg text-muted-foreground space-y-4">
          {/* First paragraph */}
          {descriptionParagraphs[0] && <p>{descriptionParagraphs[0]}</p>}
          
          {/* Insert content after first paragraph (e.g., image) */}
          {renderAfterFirstParagraph && renderAfterFirstParagraph()}
          
          {/* Remaining paragraphs */}
          {descriptionParagraphs.slice(1).map((para, idx) => (
            <p key={idx + 1}>{para}</p>
          ))}
        </div>
      </header>

      {/* Benefits */}
      <div className="space-y-3">
        {benefits.map((benefit, index) => (
          <div key={index} className="flex gap-3 items-start">
            <Check className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
            <span className="text-foreground font-medium">{benefit}</span>
          </div>
        ))}
      </div>

      {/* Pricing Options */}
      <fieldset className="space-y-4">
        <legend className="text-sm font-semibold uppercase tracking-wider text-primary">
          Select Your Pack
        </legend>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4" role="radiogroup" aria-label="Pricing options">
          {pricingOptions.map((option) => (
            <button
              key={option.id}
              onClick={() => handleOptionSelect(option.id)}
              role="radio"
              aria-checked={currentSelectedOption === option.id}
              aria-label={`${option.label}: ${option.quantity} jars for $${option.totalPrice.toFixed(2)}`}
              className={`relative p-5 rounded-xl border-2 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 ${
                currentSelectedOption === option.id
                  ? "border-accent bg-accent/5 shadow-lg scale-105 ring-2 ring-accent/20"
                  : "border-border hover:border-accent/50 hover:shadow-md hover:scale-[1.02]"
              }`}
            >
              {/* Badge */}
              {option.badge && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-accent to-accent/90 text-accent-foreground px-4 py-1.5 rounded-full text-xs font-bold shadow-md animate-pulse">
                  {option.badge}
                </div>
              )}

              {/* Label */}
              <h4 className="font-bold text-primary text-sm mb-2">
                {option.label}
              </h4>

              {/* Quantity */}
              <p className="text-xs text-muted-foreground mb-3">
                {option.quantity}-Jar Bundle
              </p>

              {/* Price */}
              <div className="mb-3">
                <div className="flex items-baseline gap-2 justify-center">
                  <span className="text-3xl font-bold text-primary">
                    ${option.totalPrice.toFixed(2)}
                  </span>
                  {option.originalPrice && (
                    <span className="line-through text-sm text-muted-foreground">
                      ${option.originalPrice.toFixed(2)}
                    </span>
                  )}
                </div>
              </div>

              {/* Shipping */}
              {option.freeShipping && (
                <div className="flex items-center justify-center gap-1.5 text-xs text-accent font-bold bg-accent/10 py-1.5 rounded-md">
                  <Truck className="w-3.5 h-3.5" />
                  Free Shipping
                </div>
              )}
            </button>
          ))}
        </div>
      </fieldset>

      {/* Get Button */}
      <Button
        onClick={() => setIsModalOpen(true)}
        className="w-full h-14 text-lg font-bold uppercase tracking-wide shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02] bg-gradient-to-r from-primary to-primary/90 hover:from-primary/90 hover:to-primary relative overflow-hidden group"
        size="lg"
        aria-label={`Get first access for $${selected?.totalPrice.toFixed(2)}`}
      >
        <span className="relative z-10 flex items-center justify-center gap-2">
          Get - ${selected?.totalPrice.toFixed(2)}
        </span>
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
      </Button>

      {/* Email Capture Modal */}
      <EmailCaptureModal open={isModalOpen} onOpenChange={setIsModalOpen} />

      {/* Trust Badges */}
      <aside className="space-y-3 pt-6 border-t border-border" aria-label="Trust badges">
        <div className="flex items-center gap-4 p-4 rounded-xl bg-gradient-to-r from-secondary to-secondary/50 hover:shadow-md transition-all duration-300 border border-border/50">
          <div className="w-14 h-14 bg-gradient-to-br from-accent to-accent/80 rounded-xl flex items-center justify-center shadow-md flex-shrink-0">
            <Check className="w-7 h-7 text-accent-foreground" />
          </div>
          <div>
            <p className="font-bold text-sm text-foreground">
              60-Day "See-a-Difference" Guarantee
            </p>
            <p className="text-xs text-muted-foreground">
              Try risk-free. Not seeing results? Full refund, no questions asked.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4 p-4 rounded-xl bg-gradient-to-r from-secondary to-secondary/50 hover:shadow-md transition-all duration-300 border border-border/50">
          <div className="w-14 h-14 bg-gradient-to-br from-primary to-primary/80 rounded-xl flex items-center justify-center shadow-md flex-shrink-0">
            <Truck className="w-7 h-7 text-primary-foreground" />
          </div>
          <div>
            <p className="font-bold text-sm text-foreground">
              Free Shipping on 2+ Jars
            </p>
            <p className="text-xs text-muted-foreground">
              Orders ship in 3–5 days. Free shipping on bundles.
            </p>
          </div>
        </div>
      </aside>
    </div>
  );
}

export default memo(ProductInfo);
