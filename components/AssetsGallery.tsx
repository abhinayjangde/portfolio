"use client";

import { useMemo, useState } from "react";
import { Check, Copy, Download, Package } from "lucide-react";

type StyleCategory =
    | "Skills"
    | "Prompts"
    | "Kinetic Type"
    | "Hand-Drawn"
    | "Screen and UI"
    | "Data"
    | "Talking Head"
    | "Illustrated";

type StyleItem = {
    id: string;
    category: StyleCategory;
    title: string;
    description: string;
    prompt: string;
    preview: string;
};

type SkillItem = {
    id: string;
    title: string;
    description: string;
    tags: string[];
    downloadUrl: string;
    fileName: string;
    preview: string;
};

const styles: StyleItem[] = [
    {
        id: "01",
        category: "Kinetic Type",
        title: "Creator Motion Graphics",
        description:
            "The high-energy business-creator edit: huge condensed caps slamming in word by word, a yellow serif accent, and punchy, purposeful cuts.",
        prompt:
            "Create a high-energy business-creator motion graphics video about [YOUR TOPIC]. Use huge condensed uppercase typography that lands word by word, strike through the old idea in red, then emphasize the key phrase in elegant yellow italic serif lettering. Keep the background near-black with warm cinematic light, sharp cuts, and confident pacing. Build every scene around my content; keep all on-screen text concise and readable.",
        preview: "creator",
    },
    {
        id: "02",
        category: "Hand-Drawn",
        title: "Chalk Talk",
        description:
            "A teacher at a long green slate: grainy chalk strokes that skip over the board’s tooth, colored chalk for emphasis, dust falling from each line.",
        prompt:
            "Explain [YOUR TOPIC] as a hand-drawn chalk talk on a deep green classroom slate. Sketch the diagram in imperfect white chalk, then trace the important ideas in warm yellow and pink. Let chalk lines wobble, dust fall, and labels appear as if a teacher is drawing in real time. Keep the camera close to the board and the explanation simple.",
        preview: "chalk",
    },
    {
        id: "03",
        category: "Kinetic Type",
        title: "Clean Tech",
        description:
            "A calm, bright product-explainer look: cool off-white with a drifting dot grid, crisp type, floating UI cards, and clean blue highlights.",
        prompt:
            "Turn [YOUR TOPIC] into a clean product explainer. Use a cool off-white background with a faint drifting dot grid, crisp modern typography, floating interface cards, and vivid blue highlights. Reveal each step with calm, precise motion. Keep the screen airy, the hierarchy clear, and every UI detail relevant to my content.",
        preview: "tech",
    },
    {
        id: "04",
        category: "Screen and UI",
        title: "Interface Walkthrough",
        description:
            "A polished screen-led demo with focused cursor movement, thoughtful callouts, and smooth transitions between useful product moments.",
        prompt:
            "Create a polished screen and UI walkthrough for [YOUR TOPIC]. Show a clean desktop interface with a focused cursor, subtle zooms, and small annotation callouts that explain what matters. Use restrained motion, readable labels, and smooth transitions between steps. Adapt the interface and examples to my content.",
        preview: "interface",
    },
    {
        id: "05",
        category: "Data",
        title: "Numbers in Motion",
        description:
            "A clear data story where one strong chart grows in view, marks the turning point, and leaves the takeaway easy to remember.",
        prompt:
            "Visualize [YOUR TOPIC] as a focused data story. Animate a single clean chart on a dark ink-blue canvas, drawing the axes first and the data line second. Use one warm accent color to mark the key turning point, reveal numbers only when they are discussed, and end on one memorable takeaway. Never invent data; use only figures from my content.",
        preview: "data",
    },
    {
        id: "06",
        category: "Talking Head",
        title: "Studio Conversation",
        description:
            "A warm, natural camera setup with soft window light, considered framing, and simple captions that let the speaker stay central.",
        prompt:
            "Present [YOUR TOPIC] as a warm, thoughtful talking-head video. Frame the speaker in a relaxed studio with soft window light, gentle depth of field, and one or two natural camera angles. Add restrained, well-timed captions for the key ideas. Keep the delivery human and conversational, and use subtle b-roll only when it clarifies the content.",
        preview: "talking",
    },
    {
        id: "07",
        category: "Illustrated",
        title: "Paper Cut Story",
        description:
            "A tactile illustrated world made from layered paper shapes, soft shadows, friendly colors, and small handmade details.",
        prompt:
            "Tell the story of [YOUR TOPIC] through a tactile paper-cut illustration style. Build each scene from layered colored paper shapes with visible fibers, soft cast shadows, and handmade edges. Use a friendly, limited palette and simple compositions that make the ideas easy to follow. Let pieces slide and unfold gently; tailor every scene to my content.",
        preview: "paper",
    },
];

const skills: SkillItem[] = [
    {
        id: "s01",
        title: "Cartoon Shorts",
        description:
            "Create animated cartoon short videos with AI. Offers 10 ideas, writes the script, turns your voiceover into a finished vertical MP4 with music and SFX — flat 2D bean-head characters in a colourful 3D world.",
        tags: ["Video", "Animation", "AI", "Storytelling"],
        downloadUrl:
            "https://github.com/abhinayjangde/portfolio/releases/download/skills-v1/cartoon-shorts.zip",
        fileName: "cartoon-shorts.zip",
        preview: "cartoon",
    },
    {
        id: "s02",
        title: "Faceless Shorts",
        description:
            "Narrated faceless YouTube Shorts, TikToks and Reels made 100% in code — script, free local AI voice, word-synced captions, animated shots, sound and music, rendered to MP4. Six styles: Deep Dive 3D, Night File 3D, Inside Out, Stick Story, Paper Atlas, and Toon Tale. No API keys, no credits, $0.",
        tags: ["Video", "Faceless", "Free", "Local AI"],
        downloadUrl:
            "https://github.com/abhinayjangde/portfolio/releases/download/skills-v2/faceless-shorts.zip",
        fileName: "faceless-shorts.zip",
        preview: "faceless",
    },
];

const categories = [
    "All",
    "Skills",
    "Prompts",
    "Kinetic Type",
    "Hand-Drawn",
    "Screen and UI",
    "Data",
    "Talking Head",
    "Illustrated",
] as const;

function StylePreview({ kind }: { kind: string }) {
    if (kind === "creator") {
        return (
            <div className="style-preview creator-preview" aria-hidden="true">
                <span className="creator-kicker">A better way to</span>
                <strong>GROW<br />YOUR IDEAS</strong>
                <span className="creator-strike" />
                <em>one step at a time.</em>
            </div>
        );
    }

    if (kind === "chalk") {
        return (
            <div className="style-preview chalk-preview" aria-hidden="true">
                <span className="chalk-note">start here</span>
                <div className="chalk-chart">
                    <span className="chalk-y-axis" />
                    <span className="chalk-x-axis" />
                    <svg viewBox="0 0 280 140" preserveAspectRatio="none">
                        <path d="M12 126 C75 120, 106 116, 143 101 S216 74, 260 18" />
                        <circle cx="260" cy="18" r="9" />
                    </svg>
                </div>
                <span className="chalk-number">+37%</span>
                <span className="chalk-board-note">small steps → lasting change</span>
            </div>
        );
    }

    if (kind === "tech" || kind === "interface") {
        return (
            <div className={`style-preview tech-preview ${kind === "interface" ? "interface-preview" : ""}`} aria-hidden="true">
                <div className="tech-copy">
                    <span className="tech-eyebrow">A simpler workflow</span>
                    <strong>It just<br /><mark>works.</mark></strong>
                    <span className="tech-steps">STEPS COMPLETED <b>14</b></span>
                </div>
                <div className="tech-window">
                    <div className="tech-window-head"><span>Weekly overview</span><i>● ● ●</i></div>
                    <div className="tech-bars"><span /><span /><span /><span /><span /></div>
                    <div className="tech-window-foot"><span>On track</span><b>↗ 24%</b></div>
                </div>
                <span className="tech-dot dot-one" /><span className="tech-dot dot-two" />
            </div>
        );
    }

    if (kind === "data") {
        return (
            <div className="style-preview data-preview" aria-hidden="true">
                <span className="data-label">A SMALL CHANGE, OVER TIME</span>
                <div className="data-chart">
                    <span className="data-grid grid-a" /><span className="data-grid grid-b" /><span className="data-grid grid-c" />
                    <svg viewBox="0 0 400 140" preserveAspectRatio="none">
                        <path className="data-area" d="M0 126 C70 119 98 115 148 104 S218 88 258 68 S323 41 400 12 L400 140 L0 140Z" />
                        <path className="data-line" d="M0 126 C70 119 98 115 148 104 S218 88 258 68 S323 41 400 12" />
                        <circle cx="400" cy="12" r="6" />
                    </svg>
                </div>
                <span className="data-caption">1% better, every day <b>↗</b></span>
            </div>
        );
    }

    if (kind === "talking") {
        return (
            <div className="style-preview talking-preview" aria-hidden="true">
                <span className="talking-light" />
                <div className="talking-portrait"><span /><i /></div>
                <div className="talking-subtitle"><b>Make it</b> <em>matter.</em></div>
                <span className="talking-caption">a thought worth sharing</span>
            </div>
        );
    }

    return (
        <div className="style-preview paper-preview" aria-hidden="true">
            <span className="paper-sun" />
            <span className="paper-hill hill-back" />
            <span className="paper-hill hill-front" />
            <span className="paper-card"><b>MAKE<br />ROOM</b><i>for good ideas</i></span>
            <span className="paper-spark">✳</span>
        </div>
    );
}

function StyleCard({ item }: { item: StyleItem }) {
    const [copied, setCopied] = useState(false);

    const copyPrompt = async () => {
        try {
            await navigator.clipboard.writeText(item.prompt);
            setCopied(true);
            window.setTimeout(() => setCopied(false), 1800);
        } catch {
            setCopied(false);
        }
    };

    return (
        <article className="style-card">
            <StylePreview kind={item.preview} />
            <div className="style-card-body">
                <div className="style-meta"><span>#{item.id}</span><span>{item.category}</span></div>
                <h2>{item.title}</h2>
                <p>{item.description}</p>
                <button className="style-copy-button" onClick={copyPrompt} type="button" aria-live="polite">
                    {copied ? <Check size={16} /> : <Copy size={15} />}
                    {copied ? "Copied!" : "Get the prompt"}
                </button>
            </div>
        </article>
    );
}

function SkillPreview({ kind }: { kind: string }) {
    if (kind === "faceless") {
        return (
            <div className="style-preview faceless-preview" aria-hidden="true">
                <div className="faceless-xray">
                    <span className="faceless-xray-head" />
                    <span className="faceless-xray-ribs" />
                </div>
                <div className="faceless-phone">
                    <div className="faceless-screen">
                        <span className="faceless-halo" />
                        <span className="faceless-silhouette" />
                        <div className="faceless-caption-bar">
                            <span className="faceless-word w-active">What</span>
                            <span className="faceless-word">happens</span>
                            <span className="faceless-word">if</span>
                        </div>
                        <div className="faceless-waveform">
                            <span /><span /><span /><span /><span /><span /><span /><span /><span /><span /><span /><span />
                        </div>
                    </div>
                </div>
                <span className="faceless-badge">$0</span>
                <span className="faceless-label">LOCAL AI</span>
            </div>
        );
    }

    return (
        <div className="style-preview skill-preview" aria-hidden="true">
            <div className="skill-filmstrip">
                <span className="skill-frame" />
                <span className="skill-frame" />
                <span className="skill-frame" />
                <span className="skill-frame" />
            </div>
            <div className="skill-character">
                <span className="skill-head" />
                <span className="skill-body" />
            </div>
            <div className="skill-character skill-char-two">
                <span className="skill-head" />
                <span className="skill-body" />
            </div>
            <span className="skill-sparkle s1">✦</span>
            <span className="skill-sparkle s2">✦</span>
            <span className="skill-sparkle s3">★</span>
            <span className="skill-clapboard">
                <span className="skill-clap-top" />
                <span className="skill-clap-body">
                    <b>SCENE 01</b>
                    <i>TAKE 1</i>
                </span>
            </span>
        </div>
    );
}

function SkillCard({ item }: { item: SkillItem }) {
    return (
        <article className="style-card skill-card-wrap">
            <SkillPreview kind={item.preview} />
            <div className="style-card-body">
                <div className="style-meta">
                    <span>
                        <Package size={12} style={{ display: "inline", verticalAlign: "-1px", marginRight: 4 }} />
                        Skill
                    </span>
                    <span>{item.tags[0]}</span>
                </div>
                <h2>{item.title}</h2>
                <p>{item.description}</p>
                <div className="skill-tags">
                    {item.tags.map((tag) => (
                        <span key={tag} className="skill-tag">{tag}</span>
                    ))}
                </div>
                <a
                    className="style-copy-button skill-download-button"
                    href={item.downloadUrl}
                    download={item.fileName}
                    rel="noopener noreferrer"
                >
                    <Download size={15} />
                    Download .zip
                </a>
            </div>
        </article>
    );
}

export default function AssetsPage() {
    const [activeCategory, setActiveCategory] = useState<(typeof categories)[number]>("All");

    const isSkillsTab = activeCategory === "Skills";
    const isPromptsTab = activeCategory === "Prompts";

    const visibleStyles = useMemo(() => {
        if (isSkillsTab) return [];
        if (isPromptsTab || activeCategory === "All") return styles;
        return styles.filter((item) => item.category === activeCategory);
    }, [activeCategory, isSkillsTab, isPromptsTab]);

    const visibleSkills = useMemo(() => {
        if (isSkillsTab || activeCategory === "All") return skills;
        return [];
    }, [activeCategory, isSkillsTab]);

    const totalCount = styles.length + skills.length;

    return (
        <main className="assets-page">
            <section className="assets-intro" aria-labelledby="assets-title">
                <div className="assets-heading-row">
                    <div>
                        <span className="assets-eyebrow">The prompt library</span>
                        <div className="flex gap-2">
                            <h1 id="assets-title">Prompts<span>.</span></h1> <h1 id="assets-title">Skills<span>.</span></h1> <h1 id="assets-title">Styles<span>.</span></h1> 
                        </div>
                        <p>Watch a sample, then copy its prompt. Each one rebuilds the look around your content.</p>
                    </div>
                    <span className="assets-count"><b>{String(totalCount).padStart(2, "0")}</b> assets<br />to make your own</span>
                </div>
                <div className="assets-filters" role="group" aria-label="Filter styles by category">
                    {categories.map((category) => {
                        let count: number;
                        if (category === "All") count = totalCount;
                        else if (category === "Skills") count = skills.length;
                        else if (category === "Prompts") count = styles.length;
                        else count = styles.filter((item) => item.category === category).length;
                        return (
                            <button
                                key={category}
                                className={`assets-filter${activeCategory === category ? " is-active" : ""}`}
                                onClick={() => setActiveCategory(category)}
                                type="button"
                                aria-pressed={activeCategory === category}
                            >
                                {category} <span>{count}</span>
                            </button>
                        );
                    })}
                </div>
            </section>

            {visibleSkills.length > 0 && (
                <section className="styles-grid" aria-label="Available skills">
                    {visibleSkills.map((item) => <SkillCard item={item} key={item.id} />)}
                </section>
            )}

            {visibleStyles.length > 0 && (
                <section className={`styles-grid${visibleSkills.length > 0 ? " skills-grid-gap" : ""}`} aria-label="Available styles">
                    {visibleStyles.map((item) => <StyleCard item={item} key={item.id} />)}
                </section>
            )}
        </main>
    );
}
