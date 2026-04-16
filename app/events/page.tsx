"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  ArrowLeft,
  Calendar,
  Users,
  MapPin,
  Mic,
  Trophy,
  Music,
  Briefcase,
  Sparkles,
} from "lucide-react";
import { Button, Input, Textarea, Select } from "@/components/ui";
import { EVENT_TYPES } from "@/data/mall";
import { useState } from "react";

const eventShowcase = [
  {
    icon: Music,
    title: "Live Concerts",
    description: "World-class performances in our 10,000-seat venue",
    image:
      "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&q=80",
  },
  {
    icon: Mic,
    title: "Fashion Shows",
    description: "Runway events with international designers",
    image:
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80",
  },
  {
    icon: Trophy,
    title: "Brand Activations",
    description: "Immersive brand experiences and launches",
    image:
      "https://images.unsplash.com/photo-1864113240778-2c0c7c2ed9d7?w=800&q=80",
  },
  {
    icon: Briefcase,
    title: "Corporate Events",
    description: "Conferences, galas, and corporate gatherings",
    image:
      "https://images.unsplash.com/photo-1511578314322-379afb476865?w=800&q=80",
  },
];

export default function EventsPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    eventType: "",
    date: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsSubmitting(false);
    setIsSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-background-dark">
      <header className="fixed top-0 left-0 right-0 z-50 glass">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link
            href="/"
            className="flex items-center gap-2 text-white hover:text-accent-gold transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            <span className="font-semibold">Back to Home</span>
          </Link>
          <h1 className="text-xl font-bold">
            <span className="text-gradient">DUBAI</span>{" "}
            <span className="text-white">MALL</span>
          </h1>
        </div>
      </header>

      <section className="relative pt-32 pb-20 px-6">
        <div className="absolute inset-0">
          <div
            className="absolute inset-0 bg-cover bg-center opacity-20"
            style={{
              backgroundImage: `url('https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1920&q=80')`,
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background-dark via-background-dark/95 to-background-dark" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 max-w-7xl mx-auto text-center mb-16"
        >
          <p className="text-accent-gold text-sm tracking-[0.3em] uppercase mb-4">
            Create Memories
          </p>
          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            Events <span className="text-gradient">Platform</span>
          </h1>
          <p className="text-text-secondary text-xl max-w-2xl mx-auto">
            Transform your next event into an unforgettable experience at Dubai
            Mall
          </p>
        </motion.div>

        <div className="relative z-10 max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <div className="space-y-8">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                <div className="relative aspect-video rounded-2xl overflow-hidden mb-8">
                  <div
                    className="absolute inset-0 bg-cover bg-center"
                    style={{
                      backgroundImage: `url('https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1200&q=80')`,
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background-dark/80 to-transparent" />
                </div>

                <h2 className="text-2xl font-bold text-white mb-4">
                  World-Class Event Venue
                </h2>

                <div className="grid grid-cols-2 gap-4 mb-8">
                  <div className="bg-background-card/50 border border-white/10 rounded-xl p-6">
                    <Users className="w-8 h-8 text-accent-gold mb-3" />
                    <p className="text-3xl font-bold text-white">10,000+</p>
                    <p className="text-text-secondary text-sm">Capacity</p>
                  </div>
                  <div className="bg-background-card/50 border border-white/10 rounded-xl p-6">
                    <MapPin className="w-8 h-8 text-accent-gold mb-3" />
                    <p className="text-3xl font-bold text-white">Indoor</p>
                    <p className="text-text-secondary text-sm">& Outdoor</p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="grid grid-cols-2 gap-4"
              >
                {eventShowcase.map((event, index) => (
                  <motion.div
                    key={event.title}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
                    className="bg-background-card/50 border border-white/10 rounded-xl p-4 hover:border-accent-gold/30 transition-colors"
                  >
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-10 h-10 rounded-full bg-accent-gold/10 flex items-center justify-center">
                        <event.icon className="w-4 h-4 text-accent-gold" />
                      </div>
                      <h4 className="font-semibold text-white text-sm">
                        {event.title}
                      </h4>
                    </div>
                    <p className="text-text-secondary text-xs">
                      {event.description}
                    </p>
                  </motion.div>
                ))}
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="glass rounded-3xl p-8"
            >
              {!isSubmitted ? (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="text-center mb-8">
                    <h3 className="text-2xl font-bold text-white mb-2">
                      Book Your Event
                    </h3>
                    <p className="text-text-secondary text-sm">
                      Fill out the form below and our team will contact you
                    </p>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <Input
                      label="Full Name"
                      placeholder="John Smith"
                      required
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                    />
                    <Input
                      label="Email Address"
                      type="email"
                      placeholder="john@company.com"
                      required
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                    />
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <Input
                      label="Company"
                      placeholder="Your company name"
                      value={formData.company}
                      onChange={(e) =>
                        setFormData({ ...formData, company: e.target.value })
                      }
                    />
                    <Input
                      label="Preferred Date"
                      type="date"
                      value={formData.date}
                      onChange={(e) =>
                        setFormData({ ...formData, date: e.target.value })
                      }
                    />
                  </div>

                  <Select
                    label="Event Type"
                    options={EVENT_TYPES.map((type) => ({
                      value: type.toLowerCase().replace(/ /g, "-"),
                      label: type,
                    }))}
                    value={formData.eventType}
                    onChange={(e) =>
                      setFormData({ ...formData, eventType: e.target.value })
                    }
                  />

                  <Textarea
                    label="Message"
                    placeholder="Tell us about your event vision..."
                    rows={4}
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                  />

                  <Button
                    type="submit"
                    size="lg"
                    className="w-full"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      <span className="flex items-center gap-2">
                        <svg
                          className="animate-spin h-5 w-5"
                          viewBox="0 0 24 24"
                        >
                          <circle
                            className="opacity-25"
                            cx="12"
                            cy="12"
                            r="10"
                            stroke="currentColor"
                            strokeWidth="4"
                            fill="none"
                          />
                          <path
                            className="opacity-75"
                            fill="currentColor"
                            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                          />
                        </svg>
                        Submitting...
                      </span>
                    ) : (
                      "Book Your Event"
                    )}
                  </Button>
                </form>
              ) : (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-12"
                >
                  <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-accent-gold/20 flex items-center justify-center">
                    <Sparkles className="w-10 h-10 text-accent-gold" />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-4">
                    Thank You!
                  </h3>
                  <p className="text-text-secondary mb-6">
                    Your event inquiry has been submitted. Our team will contact
                    you within 24 hours.
                  </p>
                  <Button
                    onClick={() => setIsSubmitted(false)}
                    variant="secondary"
                  >
                    Submit Another Inquiry
                  </Button>
                </motion.div>
              )}
            </motion.div>
          </div>
        </div>
      </section>

      <footer className="py-8 px-6 border-t border-white/5">
        <div className="max-w-7xl mx-auto text-center text-text-muted text-sm">
          <p>AI-generated visuals used for demonstration purposes</p>
        </div>
      </footer>
    </div>
  );
}
