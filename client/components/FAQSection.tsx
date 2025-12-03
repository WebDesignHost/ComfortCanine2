import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";
import { memo } from "react";

interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

interface FAQSectionProps {
  faqs?: FAQItem[];
}

function FAQSection({
  faqs = [
    {
      id: "1",
      question: "What's so special about CouchJump™?",
      answer:
        "CouchJump™ is specifically formulated to deliver fast, noticeable mobility improvements using veterinary-grade ingredients in a format dogs actually love. Unlike pills or powders, our soft-chew treats taste like a reward—so you never miss a dose. The Tri-Action Mobility Matrix™ targets joint health from three angles: rebuilding cartilage, restoring lubrication, and calming inflammation. That's why owners see behavioral changes (stairs, couch, play) in 2–4 weeks.",
    },
    {
      id: "2",
      question: "How long does it take to see results?",
      answer:
        "Most dogs show early signs within 2 weeks—easier rising in the morning, more interest in walks, less hesitation at stairs. Full benefits typically build over 30 days with consistent use. Some owners report improvements in as little as 10 days, while senior dogs or those with advanced stiffness may need closer to 4–6 weeks. The key is consistency: one chew twice daily at the same time each day.",
    },
    {
      id: "3",
      question: "Will it work for my dog?",
      answer:
        "Yes! CouchJump™ is formulated for dogs of all breeds and sizes showing signs of joint stiffness, mobility decline, or aging. Small dogs (10-25 lbs): 1 chew daily. Medium dogs (25-50 lbs): 1 chew twice daily. Large dogs (50-75 lbs): 2 chews twice daily. Extra-large dogs (75+ lbs): 3 chews twice daily.",
    },
    {
      id: "4",
      question: "What if my picky dog won't eat it?",
      answer:
        "We hear you—this is the #1 reason other supplements fail. That's why we developed soft chews in duck and chicken flavors that dogs genuinely love. Plus, we offer a Flavor-Swap Guarantee: if your dog doesn't love the first flavor, we'll send a different one free. And if they truly won't eat it? Our 60-day guarantee covers you—full refund, no questions asked.",
    },
    {
      id: "5",
      question: "Is it safe to give with my dog's current medications?",
      answer:
        "CouchJump™ uses natural, vet-approved ingredients that are generally safe alongside most medications. However, always consult your veterinarian before starting any new supplement, especially if your dog is on NSAIDs, blood thinners, or steroids. Our ingredients are gentle and designed to support—not replace—veterinary care.",
    },
    {
      id: "6",
      question: "What if it doesn't work for my dog?",
      answer:
        "You have 60 full days to decide if CouchJump™ is right for your dog. If you're not seeing easier stairs, couch jumps, longer walks, or more playful moments, we'll refund every penny—no questions asked. We're confident in our formula because thousands of dogs have already seen results.",
    },
    {
      id: "7",
      question: "How do I cancel my subscription?",
      answer:
        "It's truly 2 clicks—no phone calls, no hassles. Log into your account, click 'Manage Subscription,' then 'Cancel.' Done. We want you to stay because CouchJump™ works, not because we make it hard to leave.",
    },
    {
      id: "8",
      question: "Can I use this for multiple dogs?",
      answer:
        "Absolutely! Many of our customers have 2–3 dogs on CouchJump™. That's why we offer multi-jar bundles with discount pricing, mix-and-match flavors, and Subscribe & Save for automatic shipments. The 2-3 jar bundle is our most popular option for multi-dog households.",
    },
  ],
}: FAQSectionProps) {
  return (
    <section className="py-16 md:py-24" aria-labelledby="faq-heading">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto">
          <header className="text-center mb-12">
            <h2 id="faq-heading" className="text-3xl md:text-4xl font-bold text-primary mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-lg text-muted-foreground">
              Have questions about PawJoint? Find answers below.
            </p>
          </header>

          <Accordion
            type="single"
            collapsible
            className="bg-gradient-to-br from-card to-card/50 rounded-2xl border-2 border-border/50 overflow-hidden shadow-lg"
          >
            {faqs.map((faq, index) => (
              <AccordionItem
                key={faq.id}
                value={faq.id}
                className={index === faqs.length - 1 ? "" : "border-b-0"}
              >
                <AccordionTrigger className="px-6 text-left hover:no-underline hover:bg-secondary transition-colors">
                  <span className="font-semibold text-foreground text-base">
                    {faq.question}
                  </span>
                </AccordionTrigger>
                <AccordionContent className="px-6 pb-4 text-muted-foreground">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>

          {/* Contact CTA */}
          <div className="mt-12 text-center p-8 bg-gradient-to-br from-secondary to-secondary/50 rounded-2xl border border-border/50 shadow-lg hover:shadow-xl transition-all duration-300">
            <p className="text-foreground mb-4 font-semibold text-lg">
              Still have questions? We're here to help!
            </p>
            <a
              href="mailto:support@pawjoint.com"
              className="text-primary font-bold hover:underline hover:text-accent transition-colors text-lg inline-flex items-center gap-2"
            >
              Contact our support team →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default memo(FAQSection);
