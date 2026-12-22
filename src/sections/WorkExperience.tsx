import { Card } from "@/components/Card"; // import your Card with grain effect
import Image from "next/image";
import { SectionHeader } from "@/components/SectionHeader";

import wiproLogo from "@/assets/badges/wipro.png";

const experiences = [
  {
    role: "AI/ML Intern",
    company: "Wipro Technologies Ltd",
    duration: "Sep 2025 – Nov 2025 • 3 mos",
    location: "Bangalore, India",
    logo: wiproLogo,
    description:
      "Contributing to enterprise generative AI solutions — building ML pipelines for summarization, RAG-based assistants, and customer experience enhancement using Azure OpenAI and Amazon Bedrock.",
    responsibilities: [
      "Developed a graph-based RAG system using Neo4j, improving information retrieval accuracy by 30%",
      "Integrated MLflow for model tracking, enhancing experiment reproducibility and collaboration",
    ],
  },
  {
    role: "Full Stack Developer",
    company: "MH Cognition",
    duration: "Sep 2026 – Present • 3 mos",
    location: "Chennai, India",
    // logo: reactLogo,
    description:
      "Built and maintained 4Aviators, an enterprise aviation training and institution management ERP platform, using React 19, TypeScript, Vite, and Tailwind CSS.",
    responsibilities: [
      "Core Platform Development: Built and maintained 4Aviators, an enterprise aviation training and institution management ERP platform, using React 19, TypeScript, Vite, and Tailwind CSS.",
      "Feature Architecture: Designed and implemented end-to-end modules including Institution Announcements (with dynamic target-audience filtering and role-based badges), Reports, and Recycle Bin data-recovery flows.",
      "State & Data Management: Managed server state and caching with TanStack Query, global client state with Zustand, and type-safe form validation using React Hook Form and Zod.",
      "UI & Data Visualization: Developed responsive, accessible interfaces combining Material UI (MUI), Radix UI / shadcn, and Recharts for operational dashboards, scheduling, and document/PDF/Excel workflows.",
      "Backend & IAM Collaboration: Integrated with backend services and role-based access control (IAM/permissions), supporting domain workflows such as flight mass & balance authorization, ground phases, and hostel/institution management.",
    ],
  }
  // Aug 2025 – Present
  // Implemented a complete end-to-end MLOps pipeline using MLflow for Wipat, an internal LLM-powered application used by automotive companies to upload and analyze project data such as test cases, requirements, workflow documents, and more.
  // Built experiment tracking, parameter/metric logging, model versioning, and artifact storage pipelines for both Azure OpenAI GPT models and Amazon Bedrock models.
  // Designed automated logging systems to monitor LLM responses, context retrieval accuracy, prompt behavior, and system performance metrics.
  // Containerized the MLflow system using Docker and deployed it with a public MLflow UI, enabling the team to monitor model performance and pipeline stability in real time.
  // Implemented robust retrieved-context pipelines using MLflow Artifacts + AWS S3, ensuring complete traceability of prompts, retrieved documents, and generated outputs.
  // Helped the engineering team improve LLM accuracy, latency, and reliability, contributing to more consistent workflow detection and prompt evaluation for automotive use cases.
  // Tech: Python, MLflow, Docker, Azure OpenAI, Amazon Bedrock, AWS S3
  // Skills: MLOps, LLM Monitoring, Experiment Tracking, Prompt Engineering, Artifact Management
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

                {/* Card with grain effect */}
                <Card
                  className={`backdrop-blur-md border border-gray-700 transform transition-all duration-300 hover:scale-[1.03] hover:shadow-2xl hover:shadow-sky-500/20 w-full lg:w-[46%] ${
                    index % 2 === 0
                      ? "lg:ml-[calc(50%+2rem)]"
                      : "lg:mr-[calc(50%+2rem)]"
                  }`}
                >
                  {/* Top section: Logo + Role */}
                  <div className="flex items-start gap-4">
                    <Image
                      src={exp.logo}
                      alt={exp.company}
                      width={64}
                      height={64}
                      className="rounded-md object-contain h-16 w-16 bg-white"
                    />
                    <div>
                      <h3 className="text-lg font-bold text-white flex items-center gap-1">
                        {exp.role}
                        {/* Verified icon */}
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="h-4 w-4 text-blue-500"
                          viewBox="0 0 20 20"
                          fill="currentColor"
                        >
                          <path
                            fillRule="evenodd"
                            d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.707a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                            clipRule="evenodd"
                          />
                        </svg>
                      </h3>
                      <p className="text-sm text-gray-400">{exp.company}</p>
                    </div>
                  </div>

                  {/* Duration + Location */}
                  <div className="flex justify-between text-sm text-gray-400 mt-4">
                    <p>{exp.duration}</p>
                    <p>{exp.location}</p>
                  </div>

                  {/* Description */}
                  <p className="mt-4 text-sm text-gray-300 leading-relaxed">
                    {exp.description}
                  </p>

                  {/* Responsibilities */}
                  {exp.responsibilities && (
                    <ul className="list-disc list-inside text-gray-400 text-sm mt-3 space-y-1">
                      {exp.responsibilities.map((r) => (
                        <li key={r}>{r}</li>
                      ))}
                    </ul>
                  )}
                </Card>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
