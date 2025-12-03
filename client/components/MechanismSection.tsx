import { memo } from "react";

function MechanismSection() {
  return (
    <section className="py-16 md:py-24 bg-gradient-to-br from-secondary to-secondary/50" aria-labelledby="mechanism-heading">
      <div className="container mx-auto px-4 relative">
        <article className="max-w-3xl">
          <h2 id="mechanism-heading" className="text-3xl md:text-4xl font-bold text-primary mb-8">
            The "Morning-Motion Trap" Is Stealing Your Dog's Joy
          </h2>

          <div className="space-y-6 text-lg text-foreground leading-relaxed">
            <div>
              <h3 className="font-bold text-xl text-primary mb-3">
                Here's what's really happening:
              </h3>
              <p>
                After rest or sleep, joint fluid naturally thickens and
                inflammation spikes. This creates the stiffness and hesitation
                you see every morning—the slow rise, the reluctance at stairs,
                the limping after naps.
              </p>
            </div>

            <div className="bg-gradient-to-br from-background to-background/50 rounded-2xl p-6 border-2 border-border/50 shadow-lg">
              <p className="font-bold mb-4 text-primary text-lg">
                Without support, this pattern worsens:
              </p>
              <ul className="space-y-3 text-foreground">
                <li className="flex items-start gap-2">
                  <span className="text-destructive font-bold">✗</span>
                  <span>Stiffness leads to less movement</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-destructive font-bold">✗</span>
                  <span>Less movement leads to weaker muscles and more inflammation</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-destructive font-bold">✗</span>
                  <span>The cycle accelerates, and good days become rare</span>
                </li>
              </ul>
            </div>

            <div className="pt-4">
              <p className="text-lg font-semibold text-primary mb-3">
                The good news? This cycle can be interrupted—and often reversed.
              </p>
              <p className="text-muted-foreground">
                When you support three critical joint functions at once, your
                dog's body gets the resources it needs to rebuild, protect, and
                move freely again.
              </p>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}

export default memo(MechanismSection);
