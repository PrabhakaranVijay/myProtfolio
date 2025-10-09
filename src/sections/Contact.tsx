"use client";

import { SectionHeader } from "@/components/SectionHeader";
import Image from "next/image";

export const ContactSection = () => {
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
                <Image
                  src="/icons/email.svg"
                  alt="Email"
                  width={24}
                  height={24}
                />
                <a
                  href="mailto:prabhakaran.vijay@example.com"
                  className="text-gray-300 hover:text-sky-400 transition-colors"
                >
                  prabhakaran.vijay.17@gmail.com
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Image
                  src="/icons/phone.svg"
                  alt="Phone"
                  width={24}
                  height={24}
                />
                <span className="text-gray-300">+91 9363498940</span>
              </div>
              <div className="flex items-center gap-3">
                <Image
                  src="/icons/location.svg"
                  alt="Location"
                  width={24}
                  height={24}
                />
                <span className="text-gray-300">Bangalore, India</span>
              </div>
            </div>
          </div>

          {/* Right - Contact Form */}
          <form
            id="contact-form"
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
                rows={5}
                required
                className="w-full px-4 py-3 rounded-xl bg-gray-800 text-gray-200 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-sky-500"
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full px-6 py-3 bg-sky-500 hover:bg-sky-600 text-white font-semibold rounded-xl transition-transform duration-300 hover:scale-[1.02] shadow-md"
            >
              Send Message
            </button>

            <div
              id="contact-message-status"
              className="text-sm text-gray-400 text-center"
            ></div>
          </form>
        </div>
      </div>
    </section>
  );
};
