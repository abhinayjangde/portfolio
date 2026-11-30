const YOUTUBE_API_BASE = "https://www.googleapis.com/youtube/v3";
const YOUTUBE_CHANNEL_HANDLE = "@abhinayjangde";

type YouTubeApiResponse<T> = {
    items?: T[];
};

type ChannelItem = {
    id: string;
    contentDetails?: {
        relatedPlaylists?: {
            uploads?: string;
        };
    };
};

type PlaylistItem = {
    contentDetails?: {
        videoId?: string;
    };
};

type SearchItem = {
    id?: {
        videoId?: string;
    };
};

type VideoItem = {
    id: string;
    snippet?: {
        title?: string;
        publishedAt?: string;
        thumbnails?: {
            high?: { url?: string };
            medium?: { url?: string };
            default?: { url?: string };
        };
    };
    statistics?: {
        viewCount?: string;
    };
};

export type YouTubeVideo = {
    id: string;
    title: string;
    thumbnailUrl: string;
    publishedAt: string;
    viewCount: number;
};

export type YouTubeFeed = {
    latest: YouTubeVideo[];
    popular: YouTubeVideo[];
};

async function fetchYouTube<T>(
    resource: string,
    params: Record<string, string>
): Promise<YouTubeApiResponse<T>> {
    const apiKey = process.env.YOUTUBE_API_KEY;

    if (!apiKey) {
        throw new Error("YOUTUBE_API_KEY is not configured.");
    }

    const query = new URLSearchParams({ ...params, key: apiKey });
    const response = await fetch(`${YOUTUBE_API_BASE}/${resource}?${query}`, {
        next: { revalidate: 3600 },
    });

    if (!response.ok) {
        throw new Error(`YouTube API request failed (${response.status}).`);
    }

    return response.json() as Promise<YouTubeApiResponse<T>>;
}

function toVideo(item: VideoItem): YouTubeVideo | null {
    const snippet = item.snippet;
    const thumbnailUrl =
        snippet?.thumbnails?.high?.url ??
        snippet?.thumbnails?.medium?.url ??
        snippet?.thumbnails?.default?.url;

    if (!snippet?.title || !thumbnailUrl || !snippet.publishedAt) {
        return null;
    }

    return {
        id: item.id,
        title: snippet.title,
        thumbnailUrl,
        publishedAt: snippet.publishedAt,
        viewCount: Number(item.statistics?.viewCount ?? 0),
    };
}

export async function getYouTubeFeed(): Promise<YouTubeFeed | null> {
    if (!process.env.YOUTUBE_API_KEY) {
        return null;
    }

    try {
        const channels = await fetchYouTube<ChannelItem>("channels", {
            part: "contentDetails",
            forHandle: YOUTUBE_CHANNEL_HANDLE,
        });
        const channel = channels.items?.[0];
        const uploadsPlaylistId = channel?.contentDetails?.relatedPlaylists?.uploads;

        if (!channel || !uploadsPlaylistId) {
            return null;
        }

        const [uploads, popularSearch] = await Promise.all([
            fetchYouTube<PlaylistItem>("playlistItems", {
                part: "contentDetails",
                playlistId: uploadsPlaylistId,
                maxResults: "3",
            }),
            fetchYouTube<SearchItem>("search", {
                part: "id",
                channelId: channel.id,
                type: "video",
                order: "viewCount",
                maxResults: "3",
            }),
        ]);

        const latestIds = (uploads.items ?? [])
            .map((item) => item.contentDetails?.videoId)
            .filter((id): id is string => Boolean(id));
        const popularIds = (popularSearch.items ?? [])
            .map((item) => item.id?.videoId)
            .filter((id): id is string => Boolean(id));
        const videoIds = [...new Set([...latestIds, ...popularIds])];

        if (videoIds.length === 0) {
            return { latest: [], popular: [] };
        }

        const videos = await fetchYouTube<VideoItem>("videos", {
            part: "snippet,statistics",
            id: videoIds.join(","),
        });
        const byId = new Map(
            (videos.items ?? []).map((item) => [item.id, toVideo(item)])
        );
        const latest = latestIds
            .map((id) => byId.get(id))
            .filter((video): video is YouTubeVideo => Boolean(video))
            .slice(0, 3);
        const popular = popularIds
            .map((id) => byId.get(id))
            .filter((video): video is YouTubeVideo => Boolean(video))
            .slice(0, 3);

        return { latest, popular };
    } catch {
        return null;
    }
}
