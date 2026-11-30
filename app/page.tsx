import Achievements from "@/components/Achievements";
import Skills from "@/components/Skills";
import WhoAmI from "@/components/WhoAmI";
import imgCodebhaiya from "@/public/codebhaiya.png";
import imgCodebhaiyaAI from "@/public/img/codebhaiyaai.png"; // Placeholder for AbhiGPT
import imgCapstone from "@/public/capstone.png";
import imgSpread from "@/public/spread.png";
import { IProjects } from "../types/Projects";
import FeaturedProjects from "@/components/FeaturedProjects";
import Experience from "@/components/Experience";
import Education from "@/components/Education";
import { Suspense } from "react";
import YouTubeVideos from "@/components/YouTubeVideos";

const recentProject: IProjects[] = [
    {
        id: 2,
        slug: "codebhaiyaai",
        title: "CodeBhaiyaAI",
        description: "Agentic AI chat application with tool-calling for live web search.",
        techstack: ["Node.js", "Nextjs", "MongoDB", "Tavily API", "Agentic AI"],
        thumbnailUrl: imgCodebhaiyaAI, 
        githubUrl: "https://github.com/abhinayjangde/chat.codebhaiya",
        githubRepo: "abhinayjangde/chat.codebhaiya  ",
        liveLink: "https://chat.codebhaiya.com", 
    },
    {   
        id: 0,
        slug: "spread",
        title: "Spread",
        description: "Spread - A Social Media Platform like Twitter",
        techstack: [
            "Next.js",
            "Tailwind",
            "GraphQL",
            "Prisma",
            "PostgreSQL",
            "AWS S3",
            "Supabase",
        ],
        thumbnailUrl: imgSpread,
        githubUrl: "https://github.com/abhinayjangde/spread",
        githubRepo: "abhinayjangde/spread",
        liveLink: "https://spread.codebhaiya.com",
    },
    {
        id: 1,
        slug: "codebhaiya",
        title: "CodeBhaiya",
        description:
            "Full Stack Web App where user with creater role can write blogs",
        techstack: [
            "Next.js",
            "TypeScript",
            "Tailwind",
            "PostgreSQL",
            "Redux",
            "Digital Ocean",
        ],
        thumbnailUrl: imgCodebhaiya,
        githubUrl: "https://github.com/abhinayjangde/codebhaiya",
        githubRepo: "abhinayjangde/codebhaiya",
        liveLink: "https://www.codebhaiya.com",
    },
    
    {
        id: 3,
        slug: "crastone",
        title: "Crastone (AI Resume Generator)",
        description:
            "LLM-powered AI Resume Generator built with FastAPI, OpenAI API, and Redis.",
        techstack: ["FastAPI", "OpenAI API", "Redis", "MongoDB", "Docker"],
        thumbnailUrl: imgCapstone,
        githubUrl: "https://github.com/abhinayjangde/crastone",
        githubRepo: "abhinayjangde/crastone",
        liveLink: "https://crastone.vercel.app",
    },
];

export default function Home() {
    return (
        <main className="relative left-1/2 min-h-screen w-[min(1080px,_calc(100vw_-_48px))] -translate-x-1/2 max-[560px]:w-[calc(100vw_-_36px)]">
            <div className="px-0 py-8 space-y-20 md:py-12">
                <WhoAmI />
                <Experience />
                <Skills />
                <FeaturedProjects
                    projects={recentProject}
                    title={"featured projects"}
                />

                <Suspense
                    fallback={
                        <section aria-label="YouTube videos" className="space-y-4">
                            <div className="h-10 w-56 animate-pulse rounded bg-(--border-subtle)" />
                            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                                {[0, 1, 2].map((item) => (
                                    <div
                                        key={item}
                                        className="aspect-video animate-pulse rounded-2xl bg-(--border-subtle)"
                                    />
                                ))}
                            </div>
                        </section>
                    }
                >
                    <YouTubeVideos />
                </Suspense>

                <Achievements />
                <Education />
            </div>
        </main>
    );
}
