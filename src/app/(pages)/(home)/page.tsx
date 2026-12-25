/* eslint-disable react/jsx-no-comment-textnodes */
import Link from "next/link";
import LoopText from "@/components/home/LoopText";
import SnakeGame from "@/components/home/SnakeGame";
import StaggerText from "@/components/home/StaggerText";

const HomePage = () => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 items-center justify-center flex-1 relative py-8 lg:py-0 gap-8">
      <div className="css-blurry-gradient-blue sm:block hidden" />
      <div className="css-blurry-gradient-green sm:block hidden" />
      <MainSection />

      <div className="sm:flex hidden justify-center z-40 px-4">
        <SnakeGame />
      </div>
    </div>
  );
};

const MainSection = () => {
  return (
    <div className="justify-center flex flex-col text-white mx-auto w-full max-w-xl gap-8 px-6 sm:px-8 lg:px-12">
      <div className="space-y-2">
        <span className="text-base sm:text-lg text-[#9bb3cb]">
          hi all, i am
        </span>
        <StaggerText>
          ridho
        </StaggerText>
      </div>
      <div className="flex items-center gap-2 text-gradient-blue text-xl sm:text-2xl md:text-3xl lg:text-4xl">
        <span aria-hidden="true">{">"}</span>
        <LoopText text="Software Engineer" />
      </div>
      <div className="gap-3 flex flex-col w-full">
        <span className="text-[#839eb8] text-sm hidden sm:inline">
          // complete the game to continue
        </span>
        <span className="text-[#839eb8] text-sm">
          // you can also see it on my Github page
        </span>
        <div className="flex gap-2 flex-wrap text-sm sm:text-base">
          <span className="text-gradient-blue">const</span>
          <span className="text-accent-green">githubLink</span>
          <span>=</span>
          <a
            href="https://github.com/edo6661"
            target="_blank"
            rel="noreferrer"
            className="text-accent-pink break-all underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-orange rounded-sm"
          >
            &quot;https://github.com/edo6661&quot;
          </a>
        </div>
        <div className="flex flex-wrap items-center gap-3 pt-2">
          <Link href="/projects" className="button text-sm">
            _view-projects
          </Link>
          <Link
            href="/about-me"
            className="border border-line text-[#9bb3cb] hover:text-secondary-white hover:border-secondary rounded-sm text-sm py-2 px-4 transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-orange"
          >
            _about-me
          </Link>
          <a
            href="/cv.pdf"
            download="Muhammad-Ridho-CV.pdf"
            className="border border-line text-[#9bb3cb] hover:text-secondary-white hover:border-secondary rounded-sm text-sm py-2 px-4 transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-orange"
          >
            _download-cv
          </a>
        </div>
      </div>
    </div>
  );
};

export default HomePage;