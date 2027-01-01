export type AnimeStatus = "completed" | "paused" | "watching";

export interface AnimeEntry {
	title: string;
	status: AnimeStatus;
	kind: string;
	note?: string;
}

/**
 * Personal anime catalogue.
 * Update directly here, or swap for an AniList GraphQL sync later if you open an account.
 */
export const animeList: AnimeEntry[] = [
	{ title: "Naruto", status: "completed", kind: "shonen", note: "The one that started it all." },
	{ title: "Boruto", status: "completed", kind: "shonen" },
	{ title: "My Hero Academia (Boku no Hero)", status: "paused", kind: "shonen", note: "Didn't finish." },
	{ title: "Akame ga Kill!", status: "completed", kind: "dark fantasy" },
	{ title: "Black Clover", status: "completed", kind: "shonen" },
	{ title: "Attack on Titan", status: "completed", kind: "dark fantasy" },
	{ title: "Demon Slayer", status: "completed", kind: "shonen" },
	{ title: "Tougen Anki", status: "completed", kind: "dark fantasy" },
	{ title: "Sakamoto Days", status: "completed", kind: "action" },
	{ title: "Fire Force", status: "completed", kind: "shonen" },
	{ title: "JoJo's Bizarre Adventure", status: "completed", kind: "action" },
	{ title: "Scissor Seven", status: "completed", kind: "donghua", note: "Chinese animation (donghua), counts in my book." },
	{ title: "The Seven Deadly Sins", status: "paused", kind: "fantasy" },
	{ title: "Tokyo Ghoul", status: "completed", kind: "dark fantasy" },
	{ title: "Hunter x Hunter", status: "completed", kind: "shonen" },
	{ title: "Jujutsu Kaisen", status: "completed", kind: "shonen" },
	{ title: "Shaman King", status: "completed", kind: "shonen" },
	{ title: "Vinland Saga", status: "completed", kind: "seinen" },
	{ title: "One Punch Man", status: "completed", kind: "action" },
	{ title: "Code Geass", status: "completed", kind: "mecha" },
	{ title: "Kaiju No. 8", status: "completed", kind: "action" },
	{ title: "Claymore", status: "completed", kind: "dark fantasy" },
	{ title: "Daemons of the Shadow Realm", status: "completed", kind: "fantasy" },
	{ title: "Chainsaw Man", status: "completed", kind: "dark fantasy" },
	{ title: "Gleipnir", status: "completed", kind: "dark fantasy" },
	{ title: "Hajime no Ippo", status: "paused", kind: "sports" },
	{ title: "Hellsing Ultimate", status: "completed", kind: "dark fantasy" },
	{ title: "Bleach", status: "paused", kind: "shonen" },
];
