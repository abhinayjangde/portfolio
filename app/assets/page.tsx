import type { Metadata } from "next";
import AssetsGallery from "@/components/AssetsGallery";

export const metadata: Metadata = {
    title: "Styles & Prompts | Abhinay Jangde",
    description:
        "Explore visual styles and copy-ready prompts for turning your ideas into distinctive videos.",
};

export default function AssetsPage() {
    return <AssetsGallery />;
}
