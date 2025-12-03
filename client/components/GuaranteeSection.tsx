import { Shield } from "lucide-react";
import { memo } from "react";

interface GuaranteeSectionProps {
  title?: string;
  description?: string;
  terms?: string[];
}

function GuaranteeSection({
  title = "60-Day \"See-a-Difference\" Guarantee",
  description =
    "Try CouchJump™ completely risk-free for 60 days. If you're not seeing easier stairs, couch jumps, longer walks, or playful moments returning, we'll refund every penny—no questions asked. We know buying a supplement online can feel uncertain. That's why we take on all the risk, so you don't have to.",
  terms = [
    "Does your dog rise more easily in the morning?",
    "Are stairs less of a struggle?",
    "Is your dog more interested in play or walks?",
    "Do you see that 'old self' spark coming back?",
  ],
}: GuaranteeSectionProps) {
  return (
    <section className="py-16 md:py-24 bg-secondary" aria-labelledby="guarantee-heading">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Left - Content */}
          <article>
            <header className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center flex-shrink-0" aria-hidden="true">
                <Shield className="w-6 h-6 text-accent-foreground" />
              </div>
              <h2 id="guarantee-heading" className="text-2xl md:text-3xl font-bold text-primary">
                {title}
              </h2>
            </header>

            <p className="text-lg text-foreground mb-6 leading-relaxed">
              {description}
            </p>

            <ul className="space-y-3">
              {terms.map((term, index) => (
                <li key={index} className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-accent rounded-full flex-shrink-0" />
                  <span className="text-foreground">{term}</span>
                </li>
              ))}
            </ul>

            <p className="text-sm text-muted-foreground mt-8 pt-6 border-t border-border">
              Your satisfaction is our priority. We're confident you and your
              dog will love PawJoint, but if not, we've got you covered.
            </p>
          </article>

          {/* Right - Visual */}
          <div className="flex items-center justify-center">
            <div className="relative">
              {/* Decorative circles */}
              <div className="absolute inset-0 bg-gradient-to-br from-accent/20 to-primary/20 rounded-3xl blur-2xl" />

              {/* Content box */}
              <div className="relative bg-gradient-to-br from-card to-card/80 rounded-3xl p-8 md:p-12 border-2 border-accent/20 shadow-2xl hover:shadow-accent/20 hover:scale-105 transition-all duration-300">
                <div className="text-center">
                  <div className="inline-block bg-gradient-to-r from-accent to-accent/80 text-accent-foreground rounded-full px-6 py-2.5 text-sm font-bold mb-6 shadow-lg animate-pulse">
                    RISK-FREE
                  </div>
                  <h3 className="text-3xl md:text-4xl font-bold text-primary mb-4">
                    100% Satisfaction
                  </h3>
                  <p className="text-foreground text-lg font-semibold mb-6">
                    Try PawJoint for 30 days with no risk
                  </p>
                  <div className="bg-gradient-to-br from-secondary to-secondary/50 rounded-xl p-5 border border-border/50">
                    <p className="text-sm text-foreground leading-relaxed">
                      If your dog doesn't show improved mobility and comfort,
                      we'll give you your money back. It's that simple.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default memo(GuaranteeSection);
