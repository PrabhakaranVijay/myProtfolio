import memojiImage from "../assets/memojis/1.png";
import Image from "next/image";
import ArrowDown from "../assets/icons/arrow-down.svg";
import grainImage from "../assets/images/grain.jpg";
import StarIcon from "../assets/icons/star.svg";
import SparkleIcon from "../assets/icons/sparkle.svg";
import { HeroOrbit } from "../components/HeroOrbit";

export const HeroSection = () => {
  return (
    <div className=" py-32 md:py-48 lg:py-60 relative z-0 overflow-x-clip">
      <div className="absolute inset-0 [mask-image:linear-gradient(to_bottom,transparent,black_10%,black_70%,transparent)]">
        <div
          className="absolute inset-0 -z-30 opacity-5"
          style={{
            backgroundImage: `url(${grainImage.src})`,
          }}
        ></div>
        <div className="size-[620px] hero-ring"></div>
        <div className="size-[820px] hero-ring"></div>
        <div className="size-[1020px] hero-ring"></div>
        <div className="size-[1220px] hero-ring"></div>

        <HeroOrbit
          size={320}
          rotation={-90}
          orbit
          orbitDuration="30s"
          spin
          spinDuration="6s"
        >
          <div className="size-1.5 rounded-full bg-emerald-300/20 " />
        </HeroOrbit>
        <HeroOrbit
          size={430}
          rotation={-15}
          orbit
          orbitDuration="40s"
          spin
          spinDuration="9s"
        >
          <SparkleIcon className="size-8 text-emerald-300/20 " />
        </HeroOrbit>
        <HeroOrbit
          size={440}
          rotation={80}
          orbit
          orbitDuration="50s"
          spin
          spinDuration="12s"
        >
          <SparkleIcon className="size-5 text-emerald-300/20 " />
        </HeroOrbit>
        <HeroOrbit
          size={520}
          rotation={-40}
          orbit
          orbitDuration="60s"
          spin
          spinDuration="15s"
        >
          <div className="size-2 rounded-full bg-emerald-300/20 " />
        </HeroOrbit>
        <HeroOrbit
          size={530}
          rotation={180}
          orbit
          orbitDuration="70s"
          spin
          spinDuration="10s"
        >
          <SparkleIcon className="size-10 text-emerald-300/20 " />
        </HeroOrbit>
        <HeroOrbit
          size={550}
          rotation={20}
          orbit
          orbitDuration="80s"
          spin
          spinDuration="12s"
        >
          <StarIcon className="size-12 text-emerald-300 " />
        </HeroOrbit>
        <HeroOrbit
          size={590}
          rotation={100}
          orbit
          orbitDuration="90s"
          spin
          spinDuration="15s"
        >
          <StarIcon className="size-8 text-emerald-300 " />
        </HeroOrbit>
        <HeroOrbit
          size={650}
          rotation={-5}
          orbit
          orbitDuration="100s"
          spin
          spinDuration="15s"
        >
          <div className="size-3 rounded-full bg-emerald-300/20 " />
        </HeroOrbit>
        <HeroOrbit
          size={710}
          rotation={145}
          orbit
          orbitDuration="110s"
          spin
          spinDuration="20s"
        >
          <SparkleIcon className="size-14 text-emerald-300/20 " />
        </HeroOrbit>
        <HeroOrbit
          size={720}
          rotation={85}
          orbit
          orbitDuration="120s"
          spin
          spinDuration="25s"
        >
          <div className="size-3 rounded-full bg-emerald-300/20 " />
        </HeroOrbit>
        <HeroOrbit
          size={800}
          rotation={-70}
          orbit
          orbitDuration="150s"
          spin
          spinDuration="30s"
        >
          <StarIcon className="size-28 text-emerald-300 " />
        </HeroOrbit>
      </div>

      <div className="container">
        <div className="flex flex-col items-center">
          <Image
            src={memojiImage}
            className="size-[100px] -mb-2"
            alt="person with computer"
          />
          <div className="bg-gray-950 border border-gray-800 px-4 py-1.5 inline-flex items-center gap-3 rounded-lg">
            <div className="bg-green-500 size-2.5 rounded-full relative">
              <div className="absolute inset-0 animate-ping-large rounded-full bg-green-500"></div>
            </div>
            <div className="text-sm font-medium">
              Available to boost your business.
            </div>
          </div>
        </div>
        <div className="max-w-lg mx-auto">
          <h1 className="font-serif text-3xl md:text-5xl text-center mt-1 tracking-wide">
            <span className="text-2xl">
              Hello, I’m
              <br />
            </span>
            Prabhakaran Vijay
          </h1>
          <p className="mt-4 text-center text-white/60 md:text-lg">
            A developer, ML enthusiast, and explorer of all things tech. I turn
            ideas into intelligent applications with code, creativity, and
            curiosity.
          </p>
        </div>
        <div className="flex flex-col md:flex-row justify-center items-center  mt-8 gap-4">
          <a
            href="#projects"
            className="inline-flex items-center gap-2 border border-white/15 px-6 h-12 rounded-xl"
          >
            <span className="font-semibold">
              Scroll down to explore my work.
            </span>
            <ArrowDown className="size-4" />
          </a>

          {/* <button className="inline-flex items-center gap-2 bg-white border border-white text-gray-900 px-6 h-12 rounded-xl">
            <span>👋</span>
            <span className="font-semibold">
              Let’s build something amazing together.
            </span>
          </button> */}
        </div>
      </div>
    </div>
  );
};
