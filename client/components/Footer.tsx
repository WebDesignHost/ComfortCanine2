import { Star } from "lucide-react";
import { memo } from "react";

const STAR_RATING = 5;

function Footer() {
  const testimonials = [
    {
      quote:
        "I wish I'd started this 6 months earlier. The difference is night and day.",
      author: "Lisa R., Denver",
    },
    {
      quote:
        "He's 11 and acts like he's 5 again. Worth every penny.",
      author: "Robert K., Seattle",
    },
    {
      quote:
        "No more pill fights. He literally begs for these at 8pm every night.",
      author: "Amanda S., Miami",
    },
  ];

  return (
    <footer className="bg-primary text-primary-foreground mt-20">
      {/* Testimonial Carousel */}
      <aside className="bg-primary-foreground/10 py-12" aria-label="Customer testimonials">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, idx) => (
              <blockquote key={idx} className="bg-primary/20 rounded-2xl p-6 hover:bg-primary/30 hover:scale-105 transition-all duration-300 border border-primary-foreground/10">
                <div className="flex gap-1 mb-4" role="img" aria-label={`${STAR_RATING} out of ${STAR_RATING} stars`}>
                  {Array.from({ length: STAR_RATING }, (_, i) => (
                    <Star
                      key={i}
                      className="w-4 h-4 fill-accent text-accent"
                      strokeWidth={0}
                      aria-hidden="true"
                    />
                  ))}
                </div>
                <p className="text-primary-foreground italic mb-4">
                  "{testimonial.quote}"
                </p>
                <footer className="text-primary-foreground/80 text-sm font-semibold">
                  — {testimonial.author}
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </aside>

      {/* Main Footer */}
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-8">
          <h3 className="text-2xl font-bold mb-4">ComfortCanine</h3>
          <p className="text-sm opacity-90 max-w-2xl mx-auto">
            Restore your dog's mobility and joy. Proven results in 2–4 weeks
            with veterinary-grade ingredients dogs actually love.
          </p>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-primary-foreground/20 pt-8 text-center text-sm opacity-80">
          <p>&copy; 2024 ComfortCanine. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

export default memo(Footer);
