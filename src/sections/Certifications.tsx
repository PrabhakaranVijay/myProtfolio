"use client";

import Image from "next/image";
import { SectionHeader } from "@/components/SectionHeader";
import { Card } from "@/components/Card";

import harvardCs50 from "@/assets/badges/harvard.jpg";
import oracleProfessional from "@/assets/badges/oracleProfession.jpeg";
import udemyLogo from "@/assets/badges/udemy-logo.png";
import courseraLogo from "@/assets/badges/coursera.png";

const certifications = [
  {
    title: "CS50x Introduction to Computer Science",
    issuer: "Harvard University",
    year: 2024,
    credentialId: "CS50-2024-001",
    image: harvardCs50,
    skills: [
      "Computer Science",
      "Programming",
      "Algorithms",
      "Data Structures",
    ],
    verify: "#",
  },
  {
    title: "Oracle Cloud Infrastructure - Generative AI",
    issuer: "Oracle",
    year: 2025,
    credentialId: "102907682OCI25GAIOCP",
    image: oracleProfessional,
    skills: [
      "Oracle Cloud Infrastructure",
      "Generative AI",
      "LLMs",
      "RAG",
      "Fine-tuning",
      "Generative AI Agents",
    ],
    verify:
      "https://catalog-education.oracle.com/pls/certview/sharebadge?id=2A755F774FD0D99130CCF987AD02AF438C954F75F8E31EC7260CD41E3C822157",
  },

  {
    title: "The Complete Full-Stack Web Development Bootcamp",
    issuer: "Udemy | Dr. Angela Yu",
    year: 2024,
    credentialId: "UC-8459fe77-a622-47d2-b2d5-119dc1e1542f",
    image: udemyLogo,
    skills: [
      "Full-Stack Development",
      "Web Development",
      "Node.js",
      "React",
      "PostgreSQL",
      "Web3",
      "DApps",
    ],
    verify:
      "https://www.udemy.com/certificate/UC-8459fe77-a622-47d2-b2d5-119dc1e1542f/",
  },
  {
    title: "Deep Learning Specialization",
    issuer: "Coursera | DeepLearning.AI",
    year: 2025,
    credentialId: "DL-2025-001",
    image: courseraLogo,
    skills: [
      "Machine Learning",
      "Artificial Intelligence",
      "Deep Learning",
      "Neural Networks",
      "Computer Vision",
      "Keras",
      "NLP",
      "LLMs",
    ],
    verify: "#",
  },
  // {
  //   title: "Oracle Cloud Infrastructure 2025 DevOps Professional",
  //   issuer: "Oracle",
  //   year: 2025,
  //   credentialId: "OCI-2025-001",
  //   image: oracleProfessional,
  //   skills: [
  //     "Oracle Cloud Infrastructure",
  //     "DevOps",
  //     "CI/CD",
  //     "Containerization",
  //     "Kubernetes",
  //     "Microservices",
  //   ],
  //   verify: "#",
  // },
];

export const CertificationsSection = () => {
  return (
    <section id="certifications" className="pb-16 lg:py-24">
      <div className="container">
        <SectionHeader
          eyebrow="Credentials"
          title="Certifications"
          description="Industry-recognized certifications validating my skills and expertise"
        />

        {/* Stats */}
        <div className="flex flex-wrap justify-center gap-24 mt-14 text-center">
          <div className="transition-transform duration-300 hover:scale-110 hover:-translate-y-1 hover:shadow-lg p-4 rounded-xl cursor-pointer">
            <h3 className="text-3xl font-bold text-sky-400">10+</h3>
            <p className="text-gray-400">Total Certifications</p>
          </div>
          <div className="transition-transform duration-300 hover:scale-110 hover:-translate-y-1 hover:shadow-lg p-4 rounded-xl cursor-pointer">
            <h3 className="text-3xl font-bold text-sky-400">4</h3>
            <p className="text-gray-400">Platforms</p>
          </div>
          <div className="transition-transform duration-300 hover:scale-110 hover:-translate-y-1 hover:shadow-lg p-4 rounded-xl cursor-pointer">
            <h3 className="text-3xl font-bold text-sky-400">25+</h3>
            <p className="text-gray-400">Skills Verified</p>
          </div>
        </div>

        {/* Grid - max 2 cols */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-12">
          {certifications.map((cert) => (
            <Card
              key={cert.title}
              className="p-6 flex flex-col rounded-2xl shadow-md transform transition-all duration-300 hover:scale-[1.03] hover:shadow-2xl hover:shadow-sky-500/20"
            >
              {/* Top section: Logo + Title */}
              <div className="flex items-start gap-4">
                <Image
                  src={cert.image}
                  alt={cert.title}
                  width={64}
                  height={64}
                  className="rounded-md object-contain h-16 w-16"
                />
                <div>
                  <h3 className="text-lg font-bold text-white">{cert.title}</h3>
                  <p className="text-sm text-gray-400">{cert.issuer}</p>
                </div>
              </div>

              {/* Date + Credential ID */}
              <div className="flex justify-between text-sm text-gray-400 mt-4">
                <p>Date: {cert.year}</p>
                <p>Credential ID: {cert.credentialId}</p>
              </div>

              {/* Skills */}
              <div className="flex flex-wrap gap-2 mt-4">
                {cert.skills.map((skill) => (
                  <span
                    key={skill}
                    className="bg-purple-700/20 text-purple-300 text-xs px-2 py-1 rounded-full"
                  >
                    {skill}
                  </span>
                ))}
              </div>

              {/* Verify Button */}
              {cert.verify && (
                <a
                  href={cert.verify}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6"
                >
                  <button className="bg-gray-800 hover:bg-gray-700 text-white px-4 py-2 rounded-lg font-semibold border border-gray-600 transition-colors duration-300">
                    Verify Certificate
                  </button>
                </a>
              )}
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
