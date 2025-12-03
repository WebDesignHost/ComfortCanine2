import { CheckCircle, Users, Clock, Award } from "lucide-react";
import { Button } from "@/components/ui/button";
import { memo } from "react";

function SocialProofSection() {
  return (
    <section className="py-16 md:py-24 bg-primary text-primary-foreground" aria-labelledby="social-proof-heading">
      <div className="container mx-auto px-4">
        <header className="text-center mb-16">
          <div className="inline-block bg-accent text-accent-foreground px-4 py-2 rounded-full text-sm font-semibold mb-4" role="status">
            REAL RESULTS. VET APPROVED.
          </div>
          <h2 id="social-proof-heading" className="text-4xl md:text-5xl font-bold mb-6">
            47,000+ Dogs Moving Better
          </h2>
          <p className="text-xl text-primary-foreground/90 max-w-2xl mx-auto">
            Trusted by dog parents across North America to restore mobility,
            comfort, and joy.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12" role="list">
          <div className="bg-primary-foreground/10 rounded-2xl p-6 text-center hover:bg-primary-foreground/20 hover:scale-105 transition-all duration-300 border border-primary-foreground/20 shadow-lg" role="listitem">
            <div className="flex justify-center mb-4" aria-hidden="true">
              <div className="w-14 h-14 bg-accent rounded-xl flex items-center justify-center shadow-md">
                <Users className="w-7 h-7 text-accent-foreground" />
              </div>
            </div>
            <p className="text-4xl font-bold mb-2">47,000+</p>
            <p className="text-sm text-primary-foreground/90 font-medium">Dogs Using CouchJump</p>
          </div>

          <div className="bg-primary-foreground/10 rounded-2xl p-6 text-center hover:bg-primary-foreground/20 hover:scale-105 transition-all duration-300 border border-primary-foreground/20 shadow-lg" role="listitem">
            <div className="flex justify-center mb-4" aria-hidden="true">
              <div className="w-14 h-14 bg-accent rounded-xl flex items-center justify-center shadow-md">
                <Clock className="w-7 h-7 text-accent-foreground" />
              </div>
            </div>
            <p className="text-4xl font-bold mb-2">2–4 Weeks</p>
            <p className="text-sm text-primary-foreground/90 font-medium">Visible Results</p>
          </div>

          <div className="bg-primary-foreground/10 rounded-2xl p-6 text-center hover:bg-primary-foreground/20 hover:scale-105 transition-all duration-300 border border-primary-foreground/20 shadow-lg" role="listitem">
            <div className="flex justify-center mb-4" aria-hidden="true">
              <div className="w-14 h-14 bg-accent rounded-xl flex items-center justify-center shadow-md">
                <CheckCircle className="w-7 h-7 text-accent-foreground" />
              </div>
            </div>
            <p className="text-4xl font-bold mb-2">4.8★</p>
            <p className="text-sm text-primary-foreground/90 font-medium">2,100+ Reviews</p>
          </div>

          <div className="bg-primary-foreground/10 rounded-2xl p-6 text-center hover:bg-primary-foreground/20 hover:scale-105 transition-all duration-300 border border-primary-foreground/20 shadow-lg" role="listitem">
            <div className="flex justify-center mb-4" aria-hidden="true">
              <div className="w-14 h-14 bg-accent rounded-xl flex items-center justify-center shadow-md">
                <Award className="w-7 h-7 text-accent-foreground" />
              </div>
            </div>
            <p className="text-4xl font-bold mb-2">60 Days</p>
            <p className="text-sm text-primary-foreground/90 font-medium">Money-Back Guarantee</p>
          </div>
        </div>

        <div className="text-center">
          <Button className="bg-gradient-to-r from-accent to-accent/90 text-accent-foreground hover:from-accent/90 hover:to-accent px-10 h-14 text-lg font-bold shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300 relative overflow-hidden group">
            <span className="relative z-10">Get Started</span>
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
          </Button>
        </div>
      </div>
    </section>
  );
}

export default memo(SocialProofSection);
