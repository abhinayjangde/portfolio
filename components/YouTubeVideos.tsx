import Image from "next/image";
import Link from "next/link";
import { handles } from "@/helpers/handles";
import { getYouTubeFeed, type YouTubeVideo } from "@/lib/youtube";

function VideoCard({ video }: { video: YouTubeVideo }) {
    const publishedDate = new Intl.DateTimeFormat("en", {
        month: "short",
        day: "numeric",
        year: "numeric",
        timeZone: "UTC",
    }).format(new Date(video.publishedAt));
    const views = new Intl.NumberFormat("en", {
        notation: "compact",
        maximumFractionDigits: 1,
    }).format(video.viewCount);

    return (
        <a
            href={`https://www.youtube.com/watch?v=${video.id}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Watch ${video.title} on YouTube`}
            className="group overflow-hidden rounded-2xl border border-(--border-subtle) bg-(--bg-card) shadow-sm transition-transform hover:-translate-y-1 hover:shadow-lg"
        >
            <div className="relative aspect-video overflow-hidden bg-black/5">
                <Image
                    src={video.thumbnailUrl}
                    alt=""
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 360px"
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <span className="absolute inset-0 grid place-items-center bg-black/0 transition-colors group-hover:bg-black/20">
                    <span className="grid h-12 w-12 place-items-center rounded-full bg-red-600 text-white shadow-lg">
                        <svg viewBox="0 0 24 24" aria-hidden="true" className="ml-1 h-5 w-5 fill-current">
                            <path d="M8 5v14l11-7z" />
                        </svg>
                    </span>
                </span>
            </div>
            <div className="p-4">
                <h3 className="line-clamp-2 min-h-12 font-semibold leading-6 text-(--text-ink) group-hover:text-(--accent-navy)">
                    {video.title}
                </h3>
                <p className="mt-2 text-sm text-(--text-muted)">
                    {publishedDate} <span aria-hidden="true">·</span> {views} views
                </p>
            </div>
        </a>
    );
}

export default async function YouTubeVideos() {
    const feed = await getYouTubeFeed();

    return (
        <section aria-labelledby="youtube-heading" className="space-y-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                    <p className="kicker mb-2">Watch and learn</p>
                    <h2
                        id="youtube-heading"
                        className="section-rule editorial-heading text-3xl md:text-5xl"
                    >
                        from YouTube
                    </h2>
                </div>
                <Link
                    href={handles.youtube}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="pill-button button-secondary"
                >
                    Visit my channel
                </Link>
            </div>

            {!feed ? (
                <p className="text-(--text-muted)">
                    Videos are temporarily unavailable. Visit my YouTube channel to see them all.
                </p>
            ) : (
                <div className="space-y-8">
                    <VideoGroup title="Latest videos" videos={feed.latest} />
                    <VideoGroup title="Popular videos" videos={feed.popular} />
                </div>
            )}
        </section>
    );
}

function VideoGroup({ title, videos }: { title: string; videos: YouTubeVideo[] }) {
    if (videos.length === 0) {
        return null;
    }

    return (
        <div>
            <h3 className="mb-4 text-xl font-semibold text-(--text-ink)">{title}</h3>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {videos.map((video) => (
                    <VideoCard key={video.id} video={video} />
                ))}
            </div>
        </div>
    );
}
