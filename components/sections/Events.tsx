"use client";

import { useState } from "react";
import Image from "next/image";
import { Calendar, Users, MapPin, ArrowRight, Sparkles } from "lucide-react";
import { Music, Mic, Trophy, Briefcase } from "lucide-react";
import { motion } from "framer-motion";
import { useInView } from "@/hooks";
import { Button, Input, Textarea, Select, Card } from "@/components/ui";
import { EVENT_CATEGORIES, VENUE_SPECS, EVENT_TYPES } from "@/data/mall";

const iconMap: Record<string, typeof Music> = {
  Music,
  Mic,
  Trophy,
  Briefcase,
};

export function Events() {
  const [ref, isInView] = useInView({ margin: "-80px" });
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
    <section id="events" className="relative py-32 px-6">
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1920&q=80"
          alt=""
          fill
          className="object-cover opacity-[0.06]"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background-dark via-background-dark/98 to-background-dark" />
        <div className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-accent-gold/[0.03] rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 left-0 w-[500px] h-[500px] bg-accent-gold/[0.03] rounded-full blur-[120px]" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto w-full" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <p className="text-accent-gold text-xs tracking-[0.25em] uppercase mb-4">
            Create Memories
          </p>
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Events <span className="text-gradient">Platform</span>
          </h2>
          <p className="text-text-secondary text-base max-w-xl mx-auto">
            Transform your next event into an unforgettable experience at Dubai
            Mall
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-10 mb-12">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-5"
          >
            <Card hover={false} className="p-0 overflow-hidden">
              <div className="relative aspect-[4/3]">
                <Image
                  src="https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1200&q=80"
                  alt="Event Venue"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background-dark/80 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <div className="inline-flex items-center gap-2 bg-accent-gold/15 backdrop-blur-sm rounded-full px-4 py-2">
                    <Calendar className="w-4 h-4 text-accent-gold" />
                    <span className="text-sm text-white">
                      Year-round booking
                    </span>
                  </div>
                </div>
              </div>
            </Card>

            <h3 className="text-xl font-bold text-white">
              World-Class Event Venue
            </h3>
            <div className="grid grid-cols-2 gap-3">
              <Card hover={false} className="p-4">
                <Users className="w-5 h-5 text-accent-gold mb-2" />
                <p className="text-xl font-bold text-white">
                  {VENUE_SPECS.capacity}
                </p>
                <p className="text-xs text-text-muted">Capacity</p>
              </Card>
              <Card hover={false} className="p-4">
                <MapPin className="w-5 h-5 text-accent-gold mb-2" />
                <p className="text-xl font-bold text-white">
                  {VENUE_SPECS.type}
                </p>
                <p className="text-xs text-text-muted">Options</p>
              </Card>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="space-y-3"
          >
            {EVENT_CATEGORIES.map((event, index) => {
              const Icon = iconMap[event.icon] || Music;
              return (
                <motion.div
                  key={event.title}
                  initial={{ opacity: 0, x: 16 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.4 + index * 0.08 }}
                >
                  <Card className="p-4">
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-full bg-accent-gold/10 flex items-center justify-center flex-shrink-0">
                        <Icon className="w-4 h-4 text-accent-gold" />
                      </div>
                      <div>
                        <h4 className="font-medium text-white mb-0.5">
                          {event.title}
                        </h4>
                        <p className="text-text-secondary text-sm">
                          {event.description}
                        </p>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              );
            })}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="max-w-xl mx-auto"
        >
          <Card className="p-6 md:p-8">
            {!isSubmitted ? (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="text-center mb-6">
                  <h3 className="text-xl font-bold text-white mb-1">
                    Book Your Event
                  </h3>
                  <p className="text-text-secondary text-sm">
                    Fill out the form below
                  </p>
                </div>

                <div className="grid md:grid-cols-2 gap-5">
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

                <div className="grid md:grid-cols-2 gap-5">
                  <Input
                    label="Company"
                    placeholder="Your company"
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
                  placeholder="Tell us about your event..."
                  rows={3}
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
                      <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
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
                    <span className="flex items-center gap-2">
                      Book Your Event
                      <ArrowRight className="w-4 h-4" />
                    </span>
                  )}
                </Button>
              </form>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-8"
              >
                <div className="w-16 h-16 mx-auto mb-5 rounded-full bg-accent-gold/15 flex items-center justify-center">
                  <Sparkles className="w-8 h-8 text-accent-gold" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">
                  Thank You!
                </h3>
                <p className="text-text-secondary text-sm mb-5">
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
          </Card>
        </motion.div>
      </div>
    </section>
  );
}
