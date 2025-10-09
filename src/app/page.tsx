import { Header } from "@/sections/Header";
import { HeroSection } from "@/sections/Hero";
import { AboutSection } from "@/sections/About";
import { WorkExperienceSection } from "@/sections/WorkExperience";
import { ProjectsSection } from "@/sections/Projects";
import { TapeSection } from "@/sections/Tape";
import { CertificationsSection } from "@/sections/Certifications";
// import { BlogsSection } from "@/sections/Blogs";
// import { NewsletterSection } from "@/sections/Newsletter";
// import { TestimonialsSection } from "@/sections/Testimonials";
import { ContactSection } from "@/sections/Contact";
import { Footer } from "@/sections/Footer";
import ScrollToTopButton from "@/sections/ScrollToTopButton";

export default function Home() {
  return (
    <div>
      {/* Header */}
      <Header />

      {/* Hero */}
      <section id="home" className="scroll-mt-28">
        <HeroSection />
      </section>

      {/* About */}
      <section id="about" className="scroll-mt-28">
        <AboutSection />
      </section>

      {/* Work Experience */}
      <section id="work-experience" className="scroll-mt-28">
        <WorkExperienceSection />
      </section>

      {/* Projects */}
      <section id="projects" className="scroll-mt-28">
        <ProjectsSection />
      </section>

      {/* Tape */}
      <section id="tape" className="scroll-mt-28">
        <TapeSection />
      </section>

      {/* Certifications */}
      <section id="certifications" className="scroll-mt-28">
        <CertificationsSection />
      </section>

      {/* Blogs */}
      {/* <section id="blogs" className="scroll-mt-28">
        <BlogsSection />
      </section> */}

      {/* Newsletter */}
      {/* <section id="newsletter" className="scroll-mt-28">
        <NewsletterSection />
      </section> */}

      {/* Testimonials */}
      {/* <section id="testimonials" className="scroll-mt-28">
        <TestimonialsSection />
      </section> */}

      {/* Contact */}
      <section id="contact" className="scroll-mt-28">
        <ContactSection />
      </section>

      {/* Footer */}
      <Footer />

      {/* Scroll to Top Button */}
      <ScrollToTopButton />
    </div>
  );
}
