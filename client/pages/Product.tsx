import { useState } from "react";
import ProductGallery from "@/components/ProductGallery";
import ProductInfo from "@/components/ProductInfo";
import OutcomeBadgesSection from "@/components/OutcomeBadgesSection";
import MechanismSection from "@/components/MechanismSection";
import IngredientsSection from "@/components/IngredientsSection";
import SocialProofSection from "@/components/SocialProofSection";
import TestimonialSection from "@/components/TestimonialSection";
import GuaranteeSection from "@/components/GuaranteeSection";
import FAQSection from "@/components/FAQSection";
import { Button } from "@/components/ui/button";
import EmailCaptureModal from "@/components/EmailCaptureModal";

const pricingOptions = [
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
];

export default function Product() {
  // Default to "Most Popular" (id: "2") to match ProductInfo default
  const [selectedOption, setSelectedOption] = useState<string>("2");
  const [isModalOpen, setIsModalOpen] = useState(false);

  const selectedPack = pricingOptions.find((opt) => opt.id === selectedOption);

  return (
    <main className="min-h-screen bg-gradient-to-b from-background to-secondary/20">
      {/* Hero Product Section */}
      <section className="py-12 md:py-20 border-b border-border/50">
        <div className="container mx-auto px-0 md:px-4">
          <div className="max-w-4xl mx-auto">
            <ProductInfo 
              selectedOption={selectedOption ?? undefined}
              onOptionSelect={setSelectedOption}
              renderAfterFirstParagraph={() => (
                <div className="my-8 md:my-12">
                  <ProductGallery />
                </div>
              )}
            />
          </div>
        </div>
      </section>

      {/* Outcome Badges Section */}
      <OutcomeBadgesSection />

      {/* Mechanism Section */}
      <MechanismSection />

      {/* Ingredients Section */}
      <IngredientsSection />

      {/* Social Proof Section */}
      <SocialProofSection />

      {/* Testimonials Section */}
      <TestimonialSection />

      {/* Guarantee Section */}
      <GuaranteeSection />

      {/* FAQ Section */}
      <FAQSection />

      {/* Mobile CTA Bar - Shows when pack is selected */}
      {selectedPack && (
        <div className="fixed bottom-0 left-0 right-0 bg-gradient-to-r from-primary to-primary/95 text-primary-foreground p-4 border-t border-primary-foreground/20 md:hidden animate-in slide-in-from-bottom-2 z-30 shadow-2xl backdrop-blur-sm">
          <div className="container mx-auto px-4 flex items-center justify-between gap-4">
            <div>
              <p className="text-xs opacity-90 font-semibold">{selectedPack.label}</p>
              <p className="text-2xl font-bold">${selectedPack.totalPrice.toFixed(2)}</p>
            </div>
            <Button
              onClick={() => setIsModalOpen(true)}
              className="bg-gradient-to-r from-accent to-accent/90 text-accent-foreground hover:from-accent/90 hover:to-accent px-6 whitespace-nowrap shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 relative overflow-hidden group h-12"
            >
              <span className="relative z-10 flex items-center gap-2">
                Get
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
            </Button>
          </div>
        </div>
      )}

      {/* Email Capture Modal */}
      <EmailCaptureModal open={isModalOpen} onOpenChange={setIsModalOpen} />
    </main>
  );
}
