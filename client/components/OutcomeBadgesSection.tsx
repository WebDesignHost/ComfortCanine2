import { ArrowUp, Zap, Sparkles } from "lucide-react";
import { memo } from "react";

function OutcomeBadgesSection() {
  return (
    <section className="py-16 md:py-24" aria-labelledby="outcome-heading">
      <div className="container mx-auto px-4">
        <header className="text-center mb-12">
          <h2 id="outcome-heading" className="text-3xl md:text-4xl font-bold text-primary mb-3">
            Your All-In-One Solution for Stiff, Aging, and Struggling Joints
          </h2>
          <p className="text-muted-foreground">
            Based on a 4-week owner observation study
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12" role="list">
          {/* Badge 1 */}
          <article className="bg-gradient-to-br from-card to-card/50 rounded-2xl p-8 border border-border text-center hover:border-accent hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group" role="listitem">
            <div className="w-20 h-20 bg-gradient-to-br from-accent to-accent/80 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300" aria-hidden="true">
              <ArrowUp className="w-9 h-9 text-accent-foreground" />
            </div>
            <h3 className="text-xl font-bold text-primary mb-3">
              Easier Stairs & Jumps
            </h3>
            <p className="text-muted-foreground leading-relaxed">
              No more lifting or hesitation. Watch your dog bound up stairs
              again.
            </p>
          </article>

          {/* Badge 2 */}
          <article className="bg-gradient-to-br from-card to-card/50 rounded-2xl p-8 border border-border text-center hover:border-accent hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group" role="listitem">
            <div className="w-20 h-20 bg-gradient-to-br from-primary to-primary/80 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300" aria-hidden="true">
              <Zap className="w-9 h-9 text-primary-foreground" />
            </div>
            <h3 className="text-xl font-bold text-primary mb-3">
              Longer, Happier Walks
            </h3>
            <p className="text-muted-foreground leading-relaxed">
              Energy and playfulness return. Walks become adventures again.
            </p>
          </article>

          {/* Badge 3 */}
          <article className="bg-gradient-to-br from-card to-card/50 rounded-2xl p-8 border border-border text-center hover:border-accent hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group" role="listitem">
            <div className="w-20 h-20 bg-gradient-to-br from-accent to-accent/80 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300" aria-hidden="true">
              <Sparkles className="w-9 h-9 text-accent-foreground" />
            </div>
            <h3 className="text-xl font-bold text-primary mb-3">
              "Old Self" Moments Back
            </h3>
            <p className="text-muted-foreground leading-relaxed">
              Zoomies, fetch, and couch cuddles feel effortless again.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}

export default memo(OutcomeBadgesSection);
