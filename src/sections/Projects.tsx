"use client";

import { useState } from "react";
import Image from "next/image";
import { SectionHeader } from "@/components/SectionHeader";
import { Card } from "@/components/Card";
import CheckCircleIcon from "@/assets/icons/check-circle.svg";

const portfolioProjects = [
  {
    title: "Content Moderation System",
    description:
      "AI-powered tool for moderating social media content with brand consistency and engagement optimization.",
    tech: [
      "Hugging Face",
      "Python",
      "TensorFlow",
      "JavaScript",
      "HTML",
      "CSS",
      "API",
    ],
    features: [
      "Content moderation",
      "Brand voice matching",
      "Multi-platform support",
    ],
    image: "/images/social.png",
    demo: "#",
    github: "#",
    categories: ["AI/ML"],
    year: 2024,
  },
  {
    title: "E-Commerce Dashboard",
    description:
      "A powerful dashboard for managing sales, inventory, and customer analytics.",
    tech: ["React", "Node.js", "Express", "MongoDB"],
    features: [
      "Real-time sales tracking",
      "Product management",
      "Customer insights",
    ],
    image: "/images/dashboard.png",
    demo: "#",
    github: "#",
    categories: ["Full-Stack"],
    year: 2023,
  },
];

const categories = ["All", "AI/ML", "Full-Stack", "Software", "Mobile"];

export const ProjectsSection = () => {
  const [activeCategory, setActiveCategory] = useState("All");

  // filter + limit to 2 rows (4 items for 2-col, 2 items for 1-col)
  const filteredProjects =
    activeCategory === "All"
      ? portfolioProjects
      : portfolioProjects.filter((p) => p.categories.includes(activeCategory));

  // max 4 projects visible
  const visibleProjects = filteredProjects.slice(0, 4);

  return (
    <section id="projects" className="pb-16 lg:py-24">
      <div className="container">
        <SectionHeader
          eyebrow="Real-World Results"
          title="Featured Projects"
          description="See how I transformed concepts into engaging digital experiences"
        />

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-3 mt-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`filter-btn px-4 py-2 rounded-lg text-sm font-medium transition ${
                activeCategory === cat
                  ? "bg-white text-gray-900"
                  : "bg-white/10 text-white hover:bg-white/20"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid (always max 2 cols, 1 on mobile) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
          {visibleProjects.map((project) => (
            <Card
              key={project.title}
              className="p-6 flex flex-col rounded-2xl shadow-md transform transition-all duration-300 hover:scale-[1.03] hover:shadow-2xl hover:shadow-sky-500/20"
            >
              {/* Image */}
              <div className="h-48 w-full">
                <Image
                  src={project.image}
                  alt={project.title}
                  width={500}
                  height={300}
                  className="rounded-lg mb-4 h-full w-full object-cover"
                />
              </div>

              {/* Title + Year */}
              <div className="flex justify-between items-center mb-2">
                <h3 className="text-lg font-bold pt-2">{project.title}</h3>
                <span className="text-sm text-gray-400">{project.year}</span>
              </div>

              {/* Description */}
              <p className="text-sm text-gray-400 mb-4">
                {project.description}
              </p>

              {/* Categories */}
              <div className="flex flex-wrap gap-2 mb-3">
                {project.categories.map((cat) => (
                  <span
                    key={cat}
                    className="bg-sky-500/20 text-sky-300 text-xs px-2 py-1 rounded-full"
                  >
                    {cat}
                  </span>
                ))}
              </div>

              {/* Tech stack */}
              <div className="flex flex-wrap gap-2 mb-4">
                {project.tech.map((tech) => (
                  <span
                    key={tech}
                    className="bg-white/10 text-white text-xs px-3 py-1 rounded-full"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Features */}
              <ul className="flex flex-col gap-1 mt-3 text-sm text-white/70 mb-6 flex-grow">
                {project.features.map((feature) => (
                  <li key={feature} className="flex gap-2">
                    <CheckCircleIcon className="size-4 mt-0.5" />
                    {feature}
                  </li>
                ))}
              </ul>

              {/* Buttons */}
              <div className="flex gap-3 mt-auto">
                {project.demo && (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <button className="bg-sky-500 hover:bg-sky-600 text-white px-4 py-2 rounded-lg font-semibold transition-colors duration-300">
                      Live Demo
                    </button>
                  </a>
                )}
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <button className="bg-gray-800 hover:bg-gray-700 text-white px-4 py-2 rounded-lg font-semibold border border-gray-600 transition-colors duration-300">
                      GitHub
                    </button>
                  </a>
                )}
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
