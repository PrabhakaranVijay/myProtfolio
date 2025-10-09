"use client";

import Image from "next/image";
import { SectionHeader } from "@/components/SectionHeader";

import wiproLogo from "@/assets/icons/python.svg";

const experiences = [
  {
    role: "AI/ML Intern",
    company: "Wipro Technologies Ltd",
    duration: "Sep 2025 – Present • 3 mos",
    location: "Bangalore, India",
    logo: wiproLogo,
    description:
      "Contributing to enterprise generative AI solutions — building ML pipelines for summarization, RAG-based assistants, and customer experience enhancement using Azure OpenAI and Amazon Bedrock.",
    responsibilities: [
      "Developed a graph-based RAG system using Neo4j, improving information retrieval accuracy by 30%",
      "Integrated MLflow for model tracking, enhancing experiment reproducibility and collaboration",
    ],
  },
];

export const WorkExperienceSection = () => {
  return (
    <section id="work-experience" className="pb-16 lg:py-24">
      <div className="container">
        <SectionHeader
          eyebrow="Experience"
          title="Work Experience"
          description="My professional journey — roles, projects, and contributions in AI and software engineering."
        />

        <div className="relative mt-16">
          {/* Vertical timeline line */}
          <div className="absolute left-8 lg:left-1/2 lg:-translate-x-1/2 w-[2px] h-full bg-gray-700" />

          {/* Experience items */}
          <div className="flex flex-col gap-12">
            {experiences.map((exp, index) => (
              <div
                key={index}
                className={`relative flex flex-col lg:flex-row ${
                  index % 2 === 0 ? "lg:justify-start" : "lg:justify-end"
                }`}
              >
                {/* Dot */}
                <div className="absolute left-7 lg:left-1/2 lg:-translate-x-1/2 bg-sky-400 rounded-full w-4 h-4 mt-2 z-10 border-4 border-gray-900" />

                {/* Content Card */}
                <div
                  className={`bg-gray-900/60 backdrop-blur-md border border-gray-700 p-6 rounded-2xl shadow-md w-full lg:w-[46%] ${
                    index % 2 === 0
                      ? "lg:ml-[calc(50%+2rem)]"
                      : "lg:mr-[calc(50%+2rem)]"
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <Image
                      src={exp.logo}
                      alt={exp.company}
                      width={48}
                      height={48}
                      className="rounded-md object-contain h-12 w-12"
                    />
                    <div>
                      <h3 className="text-lg font-bold text-white">
                        {exp.role}
                      </h3>
                      <p className="text-sm text-gray-400">{exp.company}</p>
                    </div>
                  </div>

                  <p className="mt-2 text-xs text-gray-500">
                    {exp.duration} • {exp.location}
                  </p>

                  <p className="mt-4 text-sm text-gray-300 leading-relaxed">
                    {exp.description}
                  </p>

                  {exp.responsibilities && (
                    <ul className="list-disc list-inside text-gray-400 text-sm mt-3 space-y-1">
                      {exp.responsibilities.map((r) => (
                        <li key={r}>{r}</li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
