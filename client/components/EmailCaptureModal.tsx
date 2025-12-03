import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Check, Gift, Zap, Bell } from "lucide-react";

interface EmailCaptureModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function EmailCaptureModal({
  open,
  onOpenChange,
}: EmailCaptureModalProps) {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Here you would typically send the email to your backend
    console.log("Email submitted:", email);
    setSubmitted(true);

    // Reset after a delay
    setTimeout(() => {
      setSubmitted(false);
      setEmail("");
      onOpenChange(false);
    }, 3000);
  };

  const benefits = [
    {
      icon: Zap,
      title: "First Access",
      description: "Be the first to know when CouchJump™ is available",
    },
    {
      icon: Gift,
      title: "Early-Bird Discount",
      description: "Exclusive 25% off for early supporters",
    },
    {
      icon: Bell,
      title: "VIP Updates",
      description: "Get expert tips on dog joint health & mobility",
    },
  ];

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        {!submitted ? (
          <>
            <DialogHeader>
              <DialogTitle className="text-2xl font-bold text-primary">
                Get First Access
              </DialogTitle>
              <DialogDescription className="text-base">
                Join thousands of dog parents already on the list
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-4 py-4">
              {benefits.map((benefit, idx) => (
                <div key={idx} className="flex gap-3 items-start">
                  <div className="w-10 h-10 bg-gradient-to-br from-accent to-accent/80 rounded-lg flex items-center justify-center flex-shrink-0">
                    <benefit.icon className="w-5 h-5 text-accent-foreground" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">
                      {benefit.title}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {benefit.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <form 
              action="https://formsubmit.co/comfortcanine007@gmail.com" 
              method="POST"
              onSubmit={handleSubmit} 
              className="space-y-4"
            >
              <div className="space-y-2">
                <label htmlFor="email" className="sr-only">
                  Email address
                </label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="h-12"
                  autoFocus
                />
              </div>

              <input type="hidden" name="_captcha" value="false" />
              <input type="hidden" name="_subject" value="New Early Access Signup!" />

              <Button
                type="submit"
                className="w-full h-12 text-base font-bold uppercase tracking-wide bg-gradient-to-r from-primary to-primary/90 hover:from-primary/90 hover:to-primary"
              >
                Get First Access
              </Button>

              <p className="text-xs text-muted-foreground text-center">
                We respect your privacy. Unsubscribe anytime.
              </p>
            </form>
          </>
        ) : (
          <div className="py-8 text-center space-y-4">
            <div className="w-16 h-16 bg-gradient-to-br from-accent to-accent/80 rounded-full flex items-center justify-center mx-auto">
              <Check className="w-8 h-8 text-accent-foreground" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-primary mb-2">
                You're on the list!
              </h3>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
