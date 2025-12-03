import { Zap, Droplets, Shield, Heart } from "lucide-react";
import { memo } from "react";

interface Ingredient {
  title: string;
  subtitle: string;
  description: string;
  benefits: string[];
  icon: React.ReactNode;
}

const ingredients: Ingredient[] = [
  {
    title: "Glucosamine + Chondroitin (UC-II® Collagen)",
    subtitle: "The Rebuild Crew",
    description:
      "These work together to restore the cartilage cushion that absorbs shock in every step, jump, and play session. Think of it as rebuilding the padding between joints that wear and tear have compressed.",
    benefits: [
      "Restore worn cartilage",
      "Maintain joint structure",
      "Reduce discomfort over time",
    ],
    icon: <Zap className="w-6 h-6" />,
  },
  {
    title: "Hyaluronic Acid + Omega-3s",
    subtitle: "The Lubrication System",
    description:
      "Hyaluronic acid keeps joints gliding smoothly instead of grinding—it's the natural 'WD-40' your dog's joints need. Omega-3s support the joint lining and help maintain healthy fluid levels.",
    benefits: [
      "Smooth gliding movements",
      "Natural joint lubrication",
      "Easier morning rises",
    ],
    icon: <Droplets className="w-6 h-6" />,
  },
  {
    title: "MSM + Turmeric (Curcumin)",
    subtitle: "The Calm & Recover Team",
    description:
      "MSM and turmeric work to soothe inflammation after activity, so your dog wakes up ready to move—not locked up and sore. This is especially critical for the morning-motion trap.",
    benefits: [
      "Reduce inflammation",
      "Support faster recovery",
      "Improve next-day mobility",
    ],
    icon: <Shield className="w-6 h-6" />,
  },
  {
    title: "Vitamins C & E",
    subtitle: "Your Dog's Defense Squad",
    description:
      "Vitamin C supports collagen production (essential for joint strength), while Vitamin E protects against oxidative stress that accelerates joint aging.",
    benefits: [
      "Support collagen strength",
      "Protect against aging",
      "Long-term joint health",
    ],
    icon: <Heart className="w-6 h-6" />,
  },
];

function IngredientsSection() {
  return (
    <section className="py-16 md:py-24" aria-labelledby="ingredients-heading">
      <div className="container mx-auto px-4">
        <header className="text-center mb-16">
          <h2 id="ingredients-heading" className="text-3xl md:text-4xl font-bold text-primary mb-4">
            Powerful Ingredients That Bring Visible Movement
          </h2>
          <p className="text-xl text-primary font-semibold">
            The Tri-Action Mobility Matrix™
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8" role="list">
          {ingredients.map((ingredient, index) => (
            <article
              key={index}
              className="bg-gradient-to-br from-card to-card/50 rounded-2xl p-6 border border-border hover:border-accent hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 group"
              role="listitem"
            >
              <div className="flex items-start gap-4 mb-4">
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-accent to-accent/80 flex items-center justify-center text-accent-foreground flex-shrink-0 shadow-md group-hover:scale-110 transition-transform duration-300" aria-hidden="true">
                  {ingredient.icon}
                </div>
                <div>
                  <h3 className="font-bold text-lg text-primary mb-1">
                    {ingredient.title}
                  </h3>
                  <p className="text-sm text-accent font-semibold">
                    {ingredient.subtitle}
                  </p>
                </div>
              </div>

              <p className="text-foreground mb-4 leading-relaxed">
                {ingredient.description}
              </p>

              <ul className="space-y-2">
                {ingredient.benefits.map((benefit, idx) => (
                  <li key={idx} className="flex items-center gap-2 text-sm">
                    <div className="w-2 h-2 bg-accent rounded-full" />
                    <span className="text-muted-foreground">{benefit}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <aside className="mt-16 bg-gradient-to-br from-primary to-primary/90 text-primary-foreground rounded-2xl p-8 text-center shadow-xl border border-primary/20" aria-label="Why this combination works">
          <p className="text-xl font-bold mb-4">
            Why This Combination Works:
          </p>
          <p className="text-primary-foreground/95 max-w-2xl mx-auto text-lg leading-relaxed">
            Joints need more than one solution. CouchJump™ targets all three
            critical pathways—rebuilding damaged cartilage, restoring smooth
            lubrication, and calming inflammation. That's why owners see
            behavioral changes in 2–4 weeks instead of months of waiting.
          </p>
        </aside>
      </div>
    </section>
  );
}

export default memo(IngredientsSection);
