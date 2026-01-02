"use client";

import { SectionHeader } from "@/components/SectionHeader";
import Image from "next/image";
import { useState } from "react";
import emailjs from "@emailjs/browser";
import MailIcon from "@/assets/icons/email.svg";
import PhoneIcon from "@/assets/icons/phone.svg";
import LocationIcon from "@/assets/icons/location.svg";

export const ContactSection = () => {
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setStatus("");

    const form = e.currentTarget;

    const templateParams = {
      from_name: (form.elements.namedItem("contact-name") as HTMLInputElement)
        .value,
      from_email: (form.elements.namedItem("contact-email") as HTMLInputElement)
        .value,
      subject: (form.elements.namedItem("contact-subject") as HTMLInputElement)
        .value,
      message: (
        form.elements.namedItem("contact-message") as HTMLTextAreaElement
      ).value,
    };

    emailjs
      .send(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID!,
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID!,
        templateParams,
        process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY!
      )
      .then(
        () => {
          setStatus("✅ Message sent successfully!");
          form.reset();
        },
        (error) => {
          console.error(error);
          setStatus("❌ Failed to send message. Please try again.");
        }
      )
      .finally(() => setLoading(false));
  };

  return (
    <section id="contact" className="pb-16 lg:py-24">
      <div className="container">
        <SectionHeader
          eyebrow="Contact"
          title="Let's Work Together"
          description="Have a project in mind or just want to connect? I'd love to hear from you!"
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mt-12">
          {/* Left - Contact Info */}
          <div className="space-y-6">
            <h3 className="text-xl font-semibold text-white">Get In Touch</h3>
            <p className="text-gray-400">
              Feel free to reach out via email or phone. I’m always open to
              discussing projects, ideas, or opportunities to collaborate.
            </p>

            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <MailIcon className="w-6 h-6 text-gray-300 hover:text-sky-400" />
                <a
                  href="mailto:prabhakaran.vijay.17@gmail.com"
                  className="text-gray-300 hover:text-sky-400 transition-colors"
                >
                  prabhakaran.vijay.17@gmail.com
                </a>
              </div>

              <div className="flex items-center gap-3">
                <PhoneIcon className="w-6 h-6 text-gray-300 hover:text-sky-400" />
                <span className="text-gray-300">+91 93634 98940</span>
              </div>
              <div className="flex items-center gap-3">
                <LocationIcon className="w-6 h-6 text-gray-300 hover:text-sky-400" />
                <span className="text-gray-300">Bangalore, India</span>
              </div>
            </div>

            <h3 className="text-xl font-semibold text-white pt-10">
              Social Links
            </h3>
            <div className="gap-5 mt-4">
              <a
                href="https://www.linkedin.com/in/prabhakaran-vijay/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-sky-400 transition-colors mb-2 block"
              >
                <p>LinkedIn</p>
              </a>
              <a
                href="https://github.com/prabhakaranvijay"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-sky-400 transition-colors mb-2 block"
              >
                <p>GitHub</p>
              </a>
              <a
                href="https://medium.com/@prabhakaran.vijay.17"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-sky-400 transition-colors mb-2 block"
              >
                <p>Medium</p>
              </a>
            </div>
          </div>

          {/* Right - Contact Form */}
          <form
            id="contact-form"
            onSubmit={handleSubmit}
            className="bg-gray-900/80 p-6 rounded-2xl shadow-lg space-y-5"
          >
            <div>
              <label
                htmlFor="contact-name"
                className="block text-sm font-medium text-gray-300 mb-1"
              >
                Name
              </label>
              <input
                type="text"
                id="contact-name"
                name="contact-name"
                required
                className="w-full px-4 py-3 rounded-xl bg-gray-800 text-gray-200 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-sky-500"
              />
            </div>

            <div>
              <label
                htmlFor="contact-email"
                className="block text-sm font-medium text-gray-300 mb-1"
              >
                Email
              </label>
              <input
                type="email"
                id="contact-email"
                name="contact-email"
                required
                className="w-full px-4 py-3 rounded-xl bg-gray-800 text-gray-200 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-sky-500"
              />
            </div>

            <div>
              <label
                htmlFor="contact-subject"
                className="block text-sm font-medium text-gray-300 mb-1"
              >
                Subject
              </label>
              <input
                type="text"
                id="contact-subject"
                name="contact-subject"
                required
                className="w-full px-4 py-3 rounded-xl bg-gray-800 text-gray-200 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-sky-500"
              />
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block text-sm font-medium text-gray-300 mb-1"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                name="contact-message"
                rows={5}
                required
                className="w-full px-4 py-3 rounded-xl bg-gray-800 text-gray-200 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-sky-500"
              ></textarea>
            </div>

            <button
              type="submit"
              disabled={loading}
              className={`w-full px-6 py-3 ${
                loading ? "bg-sky-400" : "bg-sky-500 hover:bg-sky-600"
              } text-white font-semibold rounded-xl transition-transform duration-300 hover:scale-[1.02] shadow-md`}
            >
              {loading ? "Sending..." : "Send Message"}
            </button>

            {status && (
              <div
                id="contact-message-status"
                className="text-sm text-gray-400 text-center mt-3"
              >
                {status}
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
};

// for future updates - https://dashboard.emailjs.com/admin
