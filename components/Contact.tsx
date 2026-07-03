"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Clock, Send, CheckCircle2 } from "lucide-react";
import { CONTACT_INFO, SERVICES } from "@/lib/data";
import { SectionHeading, useRipple } from "./ui/shared";

type FormValues = {
  name: string;
  phone: string;
  email: string;
  service: string;
  propertyType: string;
  message: string;
};

const PROPERTY_TYPES = [
  "House", "Apartment", "Villa", "Office Building",
  "Restaurant", "Hotel", "Warehouse", "Other",
];

const inputCls =
  "w-full rounded-xl border border-gray-200 bg-white px-4 py-3.5 text-sm outline-none transition-all placeholder:text-gray-400 focus:border-secondary focus:ring-4 focus:ring-secondary/10";

export default function Contact() {
  const ripple = useRipple();
  const [sent, setSent] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>();

  const onSubmit = async (data: FormValues) => {
    // TODO: wire to your API route / n8n webhook / email service
    console.log("Quote request:", data);
    await new Promise((r) => setTimeout(r, 900)); // simulate request
    setSent(true);
  };

  return (
    <section id="contact" className="section relative overflow-hidden bg-primary">
      {/* Ambient gradients */}
      <div aria-hidden className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-secondary/25 blur-3xl" />
      <div aria-hidden className="absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-accent/20 blur-3xl" />

      <div className="container-x relative">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <span className="eyebrow !bg-white/10 !text-blue-300">Get In Touch</span>
          <h2 className="mt-4 text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
            Request Your Free Quote
          </h2>
          <p className="mt-4 text-lg text-white/70">
            Tell us about your project and we&apos;ll respond within 24 hours.
          </p>
        </div>

        <div className="grid gap-10 lg:grid-cols-5">
          {/* Info card */}
          <motion.aside
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass rounded-[2rem] p-8 lg:col-span-2"
          >
            <h3 className="font-display text-xl font-semibold text-white">Contact Information</h3>
            <ul className="mt-7 space-y-6 text-sm">
              <li className="flex gap-4">
                <Phone className="shrink-0 text-accent" size={20} aria-hidden />
                <div>
                  <p className="text-white/60">Phone</p>
                  <a href={`tel:${CONTACT_INFO.phone.replace(/\s/g, "")}`} className="font-medium text-white hover:text-accent">
                    {CONTACT_INFO.phone}
                  </a>
                </div>
              </li>
              <li className="flex gap-4">
                <Mail className="shrink-0 text-accent" size={20} aria-hidden />
                <div>
                  <p className="text-white/60">Email</p>
                  <a href={`mailto:${CONTACT_INFO.email}`} className="font-medium text-white hover:text-accent">
                    {CONTACT_INFO.email}
                  </a>
                </div>
              </li>
              <li className="flex gap-4">
                <MapPin className="shrink-0 text-accent" size={20} aria-hidden />
                <div>
                  <p className="text-white/60">Address</p>
                  <p className="font-medium text-white">{CONTACT_INFO.address}</p>
                </div>
              </li>
              <li className="flex gap-4">
                <Clock className="shrink-0 text-accent" size={20} aria-hidden />
                <div>
                  <p className="text-white/60">Working Hours</p>
                  {CONTACT_INFO.hours.map((h) => (
                    <p key={h.d} className="font-medium text-white">
                      {h.d}: <span className="text-white/75">{h.h}</span>
                    </p>
                  ))}
                </div>
              </li>
            </ul>
          </motion.aside>

          {/* Form card */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="rounded-[2rem] bg-white p-8 shadow-glow lg:col-span-3"
          >
            {sent ? (
              <div className="flex h-full min-h-[380px] flex-col items-center justify-center text-center">
                <CheckCircle2 size={64} className="text-green-500" aria-hidden />
                <h3 className="mt-4 font-display text-2xl font-bold text-primary">Request received</h3>
                <p className="mt-2 max-w-sm text-gray-500">
                  Thanks for reaching out — our team will contact you within 24 hours with your free quote.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} noValidate>
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-primary">Name</label>
                    <input
                      id="name"
                      placeholder="Your full name"
                      className={inputCls}
                      aria-invalid={!!errors.name}
                      {...register("name", { required: "Please enter your name" })}
                    />
                    {errors.name && <p role="alert" className="mt-1 text-xs text-red-500">{errors.name.message}</p>}
                  </div>
                  <div>
                    <label htmlFor="phone" className="mb-1.5 block text-sm font-medium text-primary">Phone</label>
                    <input
                      id="phone"
                      type="tel"
                      placeholder="+94 7X XXX XXXX"
                      className={inputCls}
                      aria-invalid={!!errors.phone}
                      {...register("phone", {
                        required: "Please enter your phone number",
                        minLength: { value: 9, message: "Enter a valid phone number" },
                      })}
                    />
                    {errors.phone && <p role="alert" className="mt-1 text-xs text-red-500">{errors.phone.message}</p>}
                  </div>
                  <div>
                    <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-primary">Email</label>
                    <input
                      id="email"
                      type="email"
                      placeholder="you@example.com"
                      className={inputCls}
                      aria-invalid={!!errors.email}
                      {...register("email", {
                        required: "Please enter your email",
                        pattern: { value: /^\S+@\S+\.\S+$/, message: "Enter a valid email address" },
                      })}
                    />
                    {errors.email && <p role="alert" className="mt-1 text-xs text-red-500">{errors.email.message}</p>}
                  </div>
                  <div>
                    <label htmlFor="service" className="mb-1.5 block text-sm font-medium text-primary">Service Required</label>
                    <select
                      id="service"
                      className={inputCls}
                      defaultValue=""
                      aria-invalid={!!errors.service}
                      {...register("service", { required: "Please choose a service" })}
                    >
                      <option value="" disabled>Choose a service</option>
                      {SERVICES.map((s) => (
                        <option key={s.title} value={s.title}>{s.title}</option>
                      ))}
                    </select>
                    {errors.service && <p role="alert" className="mt-1 text-xs text-red-500">{errors.service.message}</p>}
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="propertyType" className="mb-1.5 block text-sm font-medium text-primary">Property Type</label>
                    <select
                      id="propertyType"
                      className={inputCls}
                      defaultValue=""
                      aria-invalid={!!errors.propertyType}
                      {...register("propertyType", { required: "Please choose a property type" })}
                    >
                      <option value="" disabled>Choose your property type</option>
                      {PROPERTY_TYPES.map((t) => (
                        <option key={t} value={t}>{t}</option>
                      ))}
                    </select>
                    {errors.propertyType && <p role="alert" className="mt-1 text-xs text-red-500">{errors.propertyType.message}</p>}
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-primary">Message</label>
                    <textarea
                      id="message"
                      rows={4}
                      placeholder="Tell us about your project — rooms, surfaces, timeline…"
                      className={inputCls}
                      {...register("message")}
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  onClick={ripple}
                  disabled={isSubmitting}
                  className="btn-gradient ripple mt-7 flex w-full items-center justify-center gap-2 disabled:opacity-60"
                >
                  <Send size={18} aria-hidden />
                  {isSubmitting ? "Sending…" : "Request Free Quote"}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
