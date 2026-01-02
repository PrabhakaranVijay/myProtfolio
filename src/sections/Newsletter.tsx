// "use client";

// import { SectionHeader } from "@/components/SectionHeader";

// export const NewsletterSection = () => {
//   return (
//     <section id="newsletter" className="pb-16 lg:py-24">
//       <div className="container">
//         <SectionHeader
//           eyebrow="Stay Updated"
//           title="Newsletter"
//           description="Get the latest tutorials, tech insights, and career tips delivered straight to your inbox."
//         />

//         {/* Form */}
//         <form
//           id="newsletter-form"
//           className="mt-10 flex flex-col sm:flex-row items-center gap-4 max-w-xl mx-auto"
//         >
//           <input
//             type="email"
//             id="newsletter-email"
//             required
//             placeholder="Enter your email address"
//             className="flex-1 px-4 py-3 rounded-xl bg-gray-800 text-gray-200 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-sky-500"
//           />
//           <button
//             type="submit"
//             className="px-6 py-3 bg-sky-500 hover:bg-sky-600 text-white font-semibold rounded-xl transition duration-300 shadow-md"
//           >
//             Subscribe
//           </button>
//         </form>

//         {/* Message */}
//         <div
//           id="newsletter-message"
//           className="mt-4 text-sm text-gray-400 text-center"
//         ></div>

//         <p className="text-gray-500 text-xs mt-6 text-center">
//           We respect your privacy. Unsubscribe at any time.
//         </p>
//       </div>
//     </section>
//   );
// };

"use client";

import { useState } from "react";
import { SectionHeader } from "@/components/SectionHeader";

export const NewsletterSection = () => {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Basic email validation
    if (!/\S+@\S+\.\S+/.test(email)) {
      setMessage("❌ Please enter a valid email address.");
      return;
    }

    setLoading(true);
    setMessage("");

    try {
      // Example: Replace with your API route / service (e.g. Mailchimp, Resend, or your backend)
      await new Promise((resolve) => setTimeout(resolve, 1500));

      setMessage("✅ Thanks for subscribing!");
      setEmail("");
    } catch (error) {
      setMessage("⚠️ Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="newsletter" className="pb-16 lg:py-24">
      <div className="container">
        <SectionHeader
          eyebrow="Stay Updated"
          title="Newsletter"
          description="Get the latest tutorials, tech insights, and career tips delivered straight to your inbox."
        />

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="mt-10 flex flex-col sm:flex-row items-center gap-4 max-w-xl mx-auto"
        >
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            placeholder="Enter your email address"
            className="flex-1 px-4 py-3 rounded-xl bg-gray-800 text-gray-200 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-sky-500"
          />
          <button
            type="submit"
            disabled={loading}
            className={`px-6 py-3 font-semibold rounded-xl transition duration-300 shadow-md 
              ${
                loading
                  ? "bg-gray-600 cursor-not-allowed"
                  : "bg-sky-500 hover:bg-sky-600 text-white"
              }`}
          >
            {loading ? "Subscribing..." : "Subscribe"}
          </button>
        </form>

        {/* Message */}
        {message && (
          <div
            id="newsletter-message"
            className="mt-4 text-sm text-center font-medium"
          >
            {message}
          </div>
        )}

        <p className="text-gray-500 text-xs mt-6 text-center">
          We respect your privacy. Unsubscribe at any time.
        </p>
      </div>
    </section>
  );
};
