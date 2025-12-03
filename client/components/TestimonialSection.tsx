import { Star } from "lucide-react";
import { memo } from "react";

interface Testimonial {
  id: string;
  author: string;
  dogName: string;
  role?: string;
  content: string;
  rating: number;
  image?: string;
}

interface TestimonialSectionProps {
  testimonials?: Testimonial[];
}

const STAR_COUNT = 5;

function TestimonialSection({
  testimonials = [
    {
      id: "1",
      author: "Sarah K.",
      dogName: "Max",
      content:
        "He went from needing help onto the couch to jumping up on his own. That was my 'this is working' moment.",
      rating: 5,
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop",
    },
    {
      id: "2",
      author: "Michael T.",
      dogName: "Bella",
      content:
        "The morning stiffness was breaking my heart. Now she practically bounces out of bed. It's like having my young dog back.",
      rating: 5,
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop",
    },
    {
      id: "3",
      author: "Jennifer M.",
      dogName: "Luna",
      content:
        "She avoided stairs for 6 months. Week 2 on CouchJump™, she climbed them without hesitation. I actually cried.",
      rating: 5,
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop",
    },
    {
      id: "4",
      author: "Dr. Sarah Mitchell",
      dogName: "Veterinary Orthopedic Specialist",
      role: "DVM, Board Certified",
      content:
        "The soft-chew format solves the biggest problem I see: compliance. Pills get spit out, but a treat that tastes good? Your dog takes it every day. That consistency creates results.",
      rating: 5,
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop",
    },
  ],
}: TestimonialSectionProps) {
  return (
    <section className="py-16 md:py-24" aria-labelledby="testimonials-heading">
      <div className="container mx-auto px-4">
        <header className="text-center mb-12">
          <h2 id="testimonials-heading" className="text-3xl md:text-4xl font-bold text-primary mb-4">
            Real Dogs. Real Results.
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            See what dog owners and veterinarians are saying about CouchJump™
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {testimonials.map((testimonial) => (
            <article
              key={testimonial.id}
              className="bg-gradient-to-br from-card to-card/50 rounded-2xl p-6 border border-border hover:border-accent hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              {/* Rating */}
              <div className="flex gap-1 mb-4" role="img" aria-label={`${testimonial.rating} out of ${STAR_COUNT} stars`}>
                {Array.from({ length: testimonial.rating }, (_, i) => (
                  <Star
                    key={i}
                    className="w-4 h-4 fill-accent text-accent"
                    strokeWidth={0}
                    aria-hidden="true"
                  />
                ))}
              </div>

              {/* Content */}
              <p className="text-foreground mb-6 leading-relaxed italic">
                "{testimonial.content}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-4">
                {testimonial.image && (
                  <img
                    src={testimonial.image}
                    alt={testimonial.author}
                    loading="lazy"
                    className="w-12 h-12 rounded-full object-cover"
                  />
                )}
                <div>
                  <p className="font-semibold text-foreground">
                    {testimonial.author}
                  </p>
                  {testimonial.role ? (
                    <p className="text-sm text-primary font-medium">
                      {testimonial.role}
                    </p>
                  ) : (
                    <p className="text-sm text-muted-foreground">
                      {testimonial.dogName}'s owner
                    </p>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default memo(TestimonialSection);
