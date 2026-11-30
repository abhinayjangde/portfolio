import { Metadata } from "next";
import ProjectsSkillPage from "@/components/ProjectsSkillPage";
import {projects} from "@/data/project-data"


export const metadata: Metadata = {
    title: "Projects | Abhinay Jangde",
    description:
        "Explore my portfolio of full-stack applications, AI-powered tools, and open-source projects built with Next.js, Node.js, and more.",
};

export default function Projects() {
    return (
        <main className="relative left-1/2 min-h-screen w-[min(1080px,_calc(100vw_-_48px))] -translate-x-1/2 max-[560px]:w-[calc(100vw_-_36px)]">
            <ProjectsSkillPage projects={projects} />
        </main>
    );
}
