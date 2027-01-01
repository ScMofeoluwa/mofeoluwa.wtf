import { type AnimeEntry, type AnimeStatus, animeList as fallbackList } from "@/data/anime";

export const ANILIST_USERNAME = "mofeoluwa";
export const ANILIST_PROFILE_URL = `https://anilist.co/user/${ANILIST_USERNAME}/animelist`;

interface AniListMediaEntry {
	status: string;
	media: {
		id: number;
		title: {
			english: string | null;
			romaji: string;
		};
		genres: string[];
		siteUrl: string;
	};
}

interface AniListResponse {
	data?: {
		MediaListCollection?: {
			lists: Array<{
				name: string;
				entries: AniListMediaEntry[];
			}>;
		};
	};
}

function mapStatus(status: string): AnimeStatus {
	if (status === "CURRENT") return "watching";
	if (status === "PAUSED") return "paused";
	return "completed";
}

export async function getAnimeCatalogue(): Promise<{
	entries: (AnimeEntry & { url?: string })[];
	source: "anilist" | "local";
}> {
	const query = `
		query ($userName: String) {
			MediaListCollection(userName: $userName, type: ANIME) {
				lists {
					name
					entries {
						status
						media {
							id
							title {
								english
								romaji
							}
							genres
							siteUrl
						}
					}
				}
			}
		}
	`;

	try {
		const res = await fetch("https://graphql.anilist.co", {
			method: "POST",
			headers: { "Content-Type": "application/json", Accept: "application/json" },
			body: JSON.stringify({ query, variables: { userName: ANILIST_USERNAME } }),
		});

		if (!res.ok) throw new Error(`AniList HTTP ${res.status}`);
		const json = (await res.json()) as AniListResponse;
		const lists = json.data?.MediaListCollection?.lists ?? [];
		const seen = new Set<number>();
		const entries: (AnimeEntry & { url?: string })[] = [];

		for (const list of lists) {
			for (const item of list.entries) {
				if (seen.has(item.media.id)) continue;
				seen.add(item.media.id);
				entries.push({
					title: item.media.title.english || item.media.title.romaji,
					status: mapStatus(item.status),
					kind: (item.media.genres[0] || "anime").toLowerCase(),
					url: item.media.siteUrl,
				});
			}
		}

		if (entries.length > 0) {
			entries.sort((a, b) => a.title.localeCompare(b.title));
			return { entries, source: "anilist" };
		}
	} catch {
		// Fall back cleanly to local static list if AniList is unreachable at build time
	}

	return { entries: fallbackList, source: "local" };
}
