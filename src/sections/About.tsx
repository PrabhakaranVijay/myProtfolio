"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

import { SectionHeader } from "@/components/SectionHeader";
import { Card } from "@/components/Card";
import { CardHeader } from "@/components/CardHeader";
import { ToolboxItems } from "@/components/ToolBoxItems";

/* ================= MEMOJIS ================= */
import memoji1 from "@/assets/memojis/1.png";
import memoji2 from "@/assets/memojis/2.png";
import memoji3 from "@/assets/memojis/3.png";
import memoji4 from "@/assets/memojis/4.png";
import memoji5 from "@/assets/memojis/5.png";
import memoji6 from "@/assets/memojis/6.png";
import memoji7 from "@/assets/memojis/7.png";
import memoji8 from "@/assets/memojis/8.png";
import memoji9 from "@/assets/memojis/9.png";
import memoji10 from "@/assets/memojis/11.png";
import memoji11 from "@/assets/memojis/10.png";
import memoji12 from "@/assets/memojis/12.png";
import memoji13 from "@/assets/memojis/13.png";
import memoji14 from "@/assets/memojis/14.png";

/* ================= ICONS ================= */
import BootstrapIcon from "@/assets/icons/bootstrap.svg";
import CIcon from "@/assets/icons/c-programming.svg";
import CppIcon from "@/assets/icons/c++.svg";
import CSS3Icon from "@/assets/icons/css3.svg";
import DockerIcon from "@/assets/icons/docker.svg";
import ExpressJsIcon from "@/assets/icons/express-js.svg";
import GitIcon from "@/assets/icons/git.svg";
import GitHubIcon from "@/assets/icons/github 1.svg";
import ColabIcon from "@/assets/icons/google-colab.svg";
import GrafanaIcon from "@/assets/icons/grafana.svg";
import HTML5Icon from "@/assets/icons/html5.svg";
import HuggingFaceIcon from "@/assets/icons/hugging-face.svg";
import JavaIcon from "@/assets/icons/java.svg";
import JavascriptIcon from "@/assets/icons/javascript.svg";
import JQueryIcon from "@/assets/icons/jquery-icon.svg";
import JupyterIcon from "@/assets/icons/jupyter.svg";
import KubernetesIcon from "@/assets/icons/kubernetes.svg";
import LinuxIcon from "@/assets/icons/linux.svg";
import MatplotlibIcon from "@/assets/icons/matplotlib.svg";
import MongoDBIcon from "@/assets/icons/mongodb.svg";
import MySQLIcon from "@/assets/icons/mysql.svg";
import NextJsIcon from "@/assets/icons/nextjs.svg";
import NodeJsIcon from "@/assets/icons/nodejs.svg";
import PandasIcon from "@/assets/icons/pandas.svg";
import PostgreSQLIcon from "@/assets/icons/postgresql.svg";
import PrometheusIcon from "@/assets/icons/prometheus.svg";
import PythonIcon from "@/assets/icons/python.svg";
import PyTorchIcon from "@/assets/icons/pytorch.svg";
import ReactIcon from "@/assets/icons/react.svg";
import ScikitLearnIcon from "@/assets/icons/scikit-learn.svg";
import SeabornIcon from "@/assets/icons/seaborn.svg";
import TailwindIcon from "@/assets/icons/tailwindcss.svg";
import TensorFlowIcon from "@/assets/icons/tensorflow.svg";
import TypeScriptIcon from "@/assets/icons/typescript.svg";
import VSCodeIcon from "@/assets/icons/vs-code.svg";

/* ================= DATA ================= */

const mlToolsBoxItems = [
  { title: "Python", iconType: PythonIcon, url: "https://www.python.org/" },
  { title: "Pandas", iconType: PandasIcon, url: "https://pandas.pydata.org/" },
  // { title: "NumPy", iconType: null, url: "https://numpy.org/" },
  {
    title: "Matplotlib",
    iconType: MatplotlibIcon,
    url: "https://matplotlib.org/",
  },
  {
    title: "Seaborn",
    iconType: SeabornIcon,
    url: "https://seaborn.pydata.org/",
  },
  {
    title: "Scikit-learn",
    iconType: ScikitLearnIcon,
    url: "https://scikit-learn.org/",
  },
  {
    title: "TensorFlow",
    iconType: TensorFlowIcon,
    url: "https://www.tensorflow.org/",
  },
  { title: "PyTorch", iconType: PyTorchIcon, url: "https://pytorch.org/" },
  { title: "Jupyter", iconType: JupyterIcon, url: "https://jupyter.org/" },
  {
    title: "Google Colab",
    iconType: ColabIcon,
    url: "https://colab.research.google.com/",
  },
  {
    title: "Hugging Face",
    iconType: HuggingFaceIcon,
    url: "https://huggingface.co/",
  },
  {
    title: "Prometheus",
    iconType: PrometheusIcon,
    url: "https://prometheus.io/",
  },
  { title: "Grafana", iconType: GrafanaIcon, url: "https://grafana.com/" },
];

const webToolsBoxItems = [
  {
    title: "JavaScript",
    iconType: JavascriptIcon,
    url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript",
  },
  {
    title: "TypeScript",
    iconType: TypeScriptIcon,
    url: "https://www.typescriptlang.org/",
  },
  {
    title: "HTML5",
    iconType: HTML5Icon,
    url: "https://developer.mozilla.org/en-US/docs/Web/Guide/HTML/HTML5",
  },
  {
    title: "CSS3",
    iconType: CSS3Icon,
    url: "https://developer.mozilla.org/en-US/docs/Web/CSS",
  },
  { title: "React", iconType: ReactIcon, url: "https://reactjs.org/" },
  // { title: "Next.js", iconType: NextJsIcon, url: "https://nextjs.org/" },
  { title: "Node.js", iconType: NodeJsIcon, url: "https://nodejs.org/" },
  {
    title: "Express.js",
    iconType: ExpressJsIcon,
    url: "https://expressjs.com/",
  },
  { title: "MongoDB", iconType: MongoDBIcon, url: "https://www.mongodb.com/" },
  { title: "MySQL", iconType: MySQLIcon, url: "https://www.mysql.com/" },
  {
    title: "PostgreSQL",
    iconType: PostgreSQLIcon,
    url: "https://www.postgresql.org/",
  },
  {
    title: "Tailwind CSS",
    iconType: TailwindIcon,
    url: "https://tailwindcss.com/",
  },
  {
    title: "Bootstrap",
    iconType: BootstrapIcon,
    url: "https://getbootstrap.com/",
  },
  { title: "jQuery", iconType: JQueryIcon, url: "https://jquery.com/" },
  { title: "Git", iconType: GitIcon, url: "https://git-scm.com/" },
  { title: "GitHub", iconType: GitHubIcon, url: "https://github.com/" },
  { title: "Docker", iconType: DockerIcon, url: "https://www.docker.com/" },
  {
    title: "Kubernetes",
    iconType: KubernetesIcon,
    url: "https://kubernetes.io/",
  },
  {
    title: "VS Code",
    iconType: VSCodeIcon,
    url: "https://code.visualstudio.com/",
  },
  // { title: "Linux", iconType: LinuxIcon, url: "https://www.linux.org/" },
  { title: "Java", iconType: JavaIcon, url: "https://www.java.com/" },
  {
    title: "C",
    iconType: CIcon,
    url: "https://en.wikipedia.org/wiki/C_(programming_language)",
  },
  { title: "C++", iconType: CppIcon, url: "https://isocpp.org/" },
];

/* ================= STAR BURST ================= */

const StarBurst = () => (
  <motion.div
    className="absolute inset-0 flex items-center justify-center pointer-events-none z-20"
    exit={{ opacity: 0 }}
  >
    {Array.from({ length: 10 }).map((_, i) => (
      <motion.span
        key={i}
        initial={{ scale: 0, x: 0, y: 0, rotate: 0, opacity: 1 }}
        animate={{
          scale: 1,
          x: Math.random() * 140 - 70,
          y: Math.random() * 140 - 70,
          rotate: Math.random() * 360,
          opacity: 0,
        }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="absolute text-yellow-400 text-xl"
      >
        ⭐
      </motion.span>
    ))}
  </motion.div>
);

/* ================= COMPONENT ================= */

export const AboutSection = () => {
  const memojis = [
    memoji1,
    memoji2,
    memoji3,
    // memoji4,
    // memoji5,
    // memoji6,
    // memoji7,
    // memoji8,
    // memoji9,
    // memoji10,
    // memoji11,
    // memoji12,
    // memoji13,
    // memoji14,
  ];

  // const [currentIndex, setCurrentIndex] = useState(0);

  // const handleMemojiClick = () => {
  //   setCurrentIndex((prev) => (prev + 1) % memojis.length);
  // };
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showBurst, setShowBurst] = useState(false);

  const handleMemojiClick = () => {
    setCurrentIndex((prev) => (prev + 1) % memojis.length);
    setShowBurst(true);
    setTimeout(() => setShowBurst(false), 600);
  };

  return (
    <div className="pb-20 lg:py-24">
      <div className="container">
        <SectionHeader
          eyebrow="About Me"
          title="A Glimpse into My Journey"
          description="I am a passionate developer with a keen eye for design and a love for creating beautiful, functional websites."
        />

        <div className="mt-20 flex flex-col gap-8 lg:grid lg:grid-cols-3 lg:grid-rows-2 lg:gap-8">
          {/* CLICKABLE MEMOJI CARD */}
          {/* <Card className="h-[320px] lg:w-[300px] flex items-center justify-center p-0">
            <div
              className="w-full h-full flex items-center justify-center cursor-pointer select-none"
              onClick={handleMemojiClick}
              title="Click to change avatar"
            >
              <Image
                src={memojis[currentIndex]}
                alt="My Memoji"
                className="transition-all duration-300 hover:scale-105 active:scale-95"
              />
            </div>
          </Card> */}

          {/* CLICKABLE MEMOJI CARD */}
          <Card className="h-[320px] lg:w-[300px] flex items-center justify-center p-0">
            <div
              className="relative w-full h-full flex items-center justify-center cursor-pointer select-none"
              onClick={handleMemojiClick}
              title="Click to change avatar"
            >
              <AnimatePresence mode="wait">
                {showBurst && <StarBurst />}
              </AnimatePresence>

              <motion.div
                key={currentIndex}
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.3 }}
              >
                <Image
                  src={memojis[currentIndex]}
                  alt="My Memoji"
                  priority
                  draggable={false}
                  className="relative z-10"
                />
              </motion.div>
            </div>
          </Card>

          {/* ABOUT TEXT */}
          <Card className="md:h-[320px] lg:col-span-2">
            <CardHeader
              title="About Me"
              description={
                <>
                  Hi, I’m Prabhakaran Vijay, a final-year CSE student at
                  Alliance University with a deep passion for AI, web
                  development, and automation.
                  <br />
                  <br />
                  I enjoy combining diverse technologies from React and Node.js
                  to TensorFlow and Kubernetes, to build meaningful solutions.
                  When I’m not coding, you’ll find me lost in books, spending
                  time with my cats, riding bikes and cars, or heading off on a
                  trek or hike. I’m also multilingual, speaking English, Tamil,
                  Telugu, and Hindi, and a big fan of anime.
                  <br />
                  <br />
                  As a team leader and lifelong learner, I’m driven by curiosity
                  and the desire to create impactful technology. If you’re
                  interested in collaborating, hiring, or just chatting about
                  tech, I’d love to hear from you! 😊
                </>
              }
            ></CardHeader>
          </Card>
          {/* SKILLS */}
          <Card className="h-[320px] lg:col-span-3 lg:row-start-2">
            <CardHeader
              title="My Skills"
              description="
                Explore the technologies and tools I use to craft exceptional
                digital experiences."
              className="px-3 pt-3 pb-0"
            ></CardHeader>
            <ToolboxItems
              items={mlToolsBoxItems}
              className="mt-6"
              itemsWrapperClassName="animate-shifting [animation-duration:35s] hover:[animation-play-state:paused] -translate-x-1/2"
            />
            <ToolboxItems
              items={webToolsBoxItems}
              className="mt-6 "
              itemsWrapperClassName="animate-shifting [animation-duration:50s] hover:[animation-play-state:paused] -translate-x-1/2"
            />
            <ToolboxItems
              items={mlToolsBoxItems}
              className="mt-6"
              itemsWrapperClassName="animate-shifting [animation-duration:50s] hover:[animation-play-state:paused] -translate-x-1/2"
            />
          </Card>
          {/* <Card className=" h-[670px] lg:col-span-3 lg:row-start-3 lg:row-span-2">
            <CardHeader
              title="Open to Global Collaboration"
              description="I'm based in India, Bangalore and open to remote work worldwide."
            ></CardHeader>
            <div className="flex items-center justify-center h-full">
              <div className=" mt-6 mb-16 flex items-center justify-center w-[800px] h-[550px] bg-black rounded-2xl">
                <video
                  src="/videos/glob.mp4"
                  autoPlay
                  loop
                  muted
                  playsInline
                  preload="auto"
                  className=" w-[550px] h-[500px] object-cover flex items-center justify-center"
                />
              </div>
            </div>
          </Card> */}
        </div>
      </div>
    </div>
  );
};

// "use client";

// import { useState } from "react";
// import Image from "next/image";

// import { SectionHeader } from "@/components/SectionHeader";
// import { Card } from "@/components/Card";
// import { CardHeader } from "@/components/CardHeader";
// import { ToolboxItems } from "@/components/ToolBoxItems";

// /* ================= MEMOJIS ================= */
// import memoji1 from "@/assets/memojis/1.png";
// import memoji2 from "@/assets/memojis/2.png";
// import memoji3 from "@/assets/memojis/3.png";
// import memoji4 from "@/assets/memojis/4.png";
// import memoji5 from "@/assets/memojis/5.png";
// import memoji6 from "@/assets/memojis/6.png";
// import memoji7 from "@/assets/memojis/7.png";
// import memoji8 from "@/assets/memojis/8.png";
// import memoji9 from "@/assets/memojis/9.png";
// import memoji10 from "@/assets/memojis/11.png";
// import memoji11 from "@/assets/memojis/10.png";
// import memoji12 from "@/assets/memojis/12.png";
// import memoji13 from "@/assets/memojis/13.png";
// import memoji14 from "@/assets/memojis/14.png";

// /* ================= ICONS ================= */
// import BootstrapIcon from "@/assets/icons/bootstrap.svg";
// import CIcon from "@/assets/icons/c-programming.svg";
// import CppIcon from "@/assets/icons/c++.svg";
// import CSS3Icon from "@/assets/icons/css3.svg";
// import DockerIcon from "@/assets/icons/docker.svg";
// import ExpressJsIcon from "@/assets/icons/express-js.svg";
// import GitIcon from "@/assets/icons/git.svg";
// import GitHubIcon from "@/assets/icons/github 1.svg";
// import ColabIcon from "@/assets/icons/google-colab.svg";
// import GrafanaIcon from "@/assets/icons/grafana.svg";
// import HTML5Icon from "@/assets/icons/html5.svg";
// import HuggingFaceIcon from "@/assets/icons/hugging-face.svg";
// import JavaIcon from "@/assets/icons/java.svg";
// import JavascriptIcon from "@/assets/icons/javascript.svg";
// import JQueryIcon from "@/assets/icons/jquery-icon.svg";
// import JupyterIcon from "@/assets/icons/jupyter.svg";
// import KubernetesIcon from "@/assets/icons/kubernetes.svg";
// import MatplotlibIcon from "@/assets/icons/matplotlib.svg";
// import MongoDBIcon from "@/assets/icons/mongodb.svg";
// import MySQLIcon from "@/assets/icons/mysql.svg";
// import NodeJsIcon from "@/assets/icons/nodejs.svg";
// import PandasIcon from "@/assets/icons/pandas.svg";
// import PostgreSQLIcon from "@/assets/icons/postgresql.svg";
// import PrometheusIcon from "@/assets/icons/prometheus.svg";
// import PythonIcon from "@/assets/icons/python.svg";
// import PyTorchIcon from "@/assets/icons/pytorch.svg";
// import ReactIcon from "@/assets/icons/react.svg";
// import ScikitLearnIcon from "@/assets/icons/scikit-learn.svg";
// import SeabornIcon from "@/assets/icons/seaborn.svg";
// import TailwindIcon from "@/assets/icons/tailwindcss.svg";
// import TensorFlowIcon from "@/assets/icons/tensorflow.svg";
// import TypeScriptIcon from "@/assets/icons/typescript.svg";
// import VSCodeIcon from "@/assets/icons/vs-code.svg";

// /* ================= DATA ================= */

// const mlToolsBoxItems = [
//   { title: "Python", iconType: PythonIcon, url: "https://www.python.org/" },
//   { title: "Pandas", iconType: PandasIcon, url: "https://pandas.pydata.org/" },
//   {
//     title: "Matplotlib",
//     iconType: MatplotlibIcon,
//     url: "https://matplotlib.org/",
//   },
//   {
//     title: "Seaborn",
//     iconType: SeabornIcon,
//     url: "https://seaborn.pydata.org/",
//   },
//   {
//     title: "Scikit-learn",
//     iconType: ScikitLearnIcon,
//     url: "https://scikit-learn.org/",
//   },
//   {
//     title: "TensorFlow",
//     iconType: TensorFlowIcon,
//     url: "https://www.tensorflow.org/",
//   },
//   { title: "PyTorch", iconType: PyTorchIcon, url: "https://pytorch.org/" },
//   { title: "Jupyter", iconType: JupyterIcon, url: "https://jupyter.org/" },
//   {
//     title: "Google Colab",
//     iconType: ColabIcon,
//     url: "https://colab.research.google.com/",
//   },
//   {
//     title: "Hugging Face",
//     iconType: HuggingFaceIcon,
//     url: "https://huggingface.co/",
//   },
//   {
//     title: "Prometheus",
//     iconType: PrometheusIcon,
//     url: "https://prometheus.io/",
//   },
//   { title: "Grafana", iconType: GrafanaIcon, url: "https://grafana.com/" },
// ];

// const webToolsBoxItems = [
//   {
//     title: "JavaScript",
//     iconType: JavascriptIcon,
//     url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript",
//   },
//   {
//     title: "TypeScript",
//     iconType: TypeScriptIcon,
//     url: "https://www.typescriptlang.org/",
//   },
//   {
//     title: "HTML5",
//     iconType: HTML5Icon,
//     url: "https://developer.mozilla.org/en-US/docs/Web/Guide/HTML/HTML5",
//   },
//   {
//     title: "CSS3",
//     iconType: CSS3Icon,
//     url: "https://developer.mozilla.org/en-US/docs/Web/CSS",
//   },
//   { title: "React", iconType: ReactIcon, url: "https://reactjs.org/" },
//   { title: "Node.js", iconType: NodeJsIcon, url: "https://nodejs.org/" },
//   {
//     title: "Express.js",
//     iconType: ExpressJsIcon,
//     url: "https://expressjs.com/",
//   },
//   { title: "MongoDB", iconType: MongoDBIcon, url: "https://www.mongodb.com/" },
//   { title: "MySQL", iconType: MySQLIcon, url: "https://www.mysql.com/" },
//   {
//     title: "PostgreSQL",
//     iconType: PostgreSQLIcon,
//     url: "https://www.postgresql.org/",
//   },
//   {
//     title: "Tailwind CSS",
//     iconType: TailwindIcon,
//     url: "https://tailwindcss.com/",
//   },
//   {
//     title: "Bootstrap",
//     iconType: BootstrapIcon,
//     url: "https://getbootstrap.com/",
//   },
//   { title: "jQuery", iconType: JQueryIcon, url: "https://jquery.com/" },
//   { title: "Git", iconType: GitIcon, url: "https://git-scm.com/" },
//   { title: "GitHub", iconType: GitHubIcon, url: "https://github.com/" },
//   { title: "Docker", iconType: DockerIcon, url: "https://www.docker.com/" },
//   {
//     title: "Kubernetes",
//     iconType: KubernetesIcon,
//     url: "https://kubernetes.io/",
//   },
//   {
//     title: "VS Code",
//     iconType: VSCodeIcon,
//     url: "https://code.visualstudio.com/",
//   },
//   { title: "Java", iconType: JavaIcon, url: "https://www.java.com/" },
//   {
//     title: "C",
//     iconType: CIcon,
//     url: "https://en.wikipedia.org/wiki/C_(programming_language)",
//   },
//   { title: "C++", iconType: CppIcon, url: "https://isocpp.org/" },
// ];

// /* ================= COMPONENT ================= */

// export const AboutSection = () => {
//   const memojis = [
//     memoji1,
//     memoji2,
//     memoji3,
//     memoji4,
//     memoji5,
//     memoji6,
//     memoji7,
//     memoji8,
//     memoji9,
//     memoji10,
//     memoji11,
//     memoji12,
//     memoji13,
//     memoji14,
//   ];

//   const [currentIndex, setCurrentIndex] = useState(0);

//   const handleMemojiClick = () => {
//     setCurrentIndex((prev) => (prev + 1) % memojis.length);
//   };

//   return (
//     <div className="pb-20 lg:py-24">
//       <div className="container">
//         <SectionHeader
//           eyebrow="About Me"
//           title="A Glimpse into My Journey"
//           description="I am a passionate developer with a keen eye for design and a love for creating beautiful, functional websites."
//         />

//         <div className="mt-20 flex flex-col gap-8 lg:grid lg:grid-cols-3 lg:grid-rows-2">
//           {/* CLICKABLE MEMOJI CARD */}
//           <Card className="h-[320px] lg:w-[300px] flex items-center justify-center p-0">
//             <div
//               className="w-full h-full flex items-center justify-center cursor-pointer select-none"
//               onClick={handleMemojiClick}
//               title="Click to change avatar"
//             >
//               <Image
//                 src={memojis[currentIndex]}
//                 alt="My Memoji"
//                 className="transition-all duration-300 hover:scale-105 active:scale-95"
//               />
//             </div>
//           </Card>

//           {/* ABOUT TEXT */}
//           <Card className="lg:col-span-2">
//             <CardHeader
//               title="About Me"
//               description={
//                 <>
//                   Hi, I’m Prabhakaran Vijay, a final-year CSE student at
//                   Alliance University with a deep passion for AI, web
//                   development, and automation.
//                   <br />
//                   <br />
//                   I enjoy combining technologies from React and Node.js to
//                   TensorFlow and Kubernetes to build meaningful solutions.
//                   <br />
//                   <br />
//                   As a lifelong learner and team leader, I’m driven by curiosity
//                   and the desire to create impactful technology.
//                 </>
//               }
//             />
//           </Card>

//           {/* SKILLS */}
//           <Card className="lg:col-span-3">
//             <CardHeader
//               title="My Skills"
//               description="Explore the technologies and tools I use to craft exceptional digital experiences."
//             />
//             <ToolboxItems items={mlToolsBoxItems} className="mt-6" />
//             <ToolboxItems items={webToolsBoxItems} className="mt-6" />
//           </Card>
//         </div>
//       </div>
//     </div>
//   );
// };
