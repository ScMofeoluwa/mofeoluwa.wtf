import type { SiteConfig } from "@/types";
import type { AstroExpressiveCodeOptions } from "astro-expressive-code";

export const siteConfig: SiteConfig = {
	author: "Mofẹ́olúwa Líjàdù",
	date: {
		locale: "en-GB",
		options: {
			day: "numeric",
			month: "short",
			year: "numeric",
		},
	},
	description:
		"Golang engineer and co-founder of theCloaq. Writing about Go concurrency, Postgres internals, and backend systems.",
	lang: "en-GB",
	ogLocale: "en_GB",
	title: "mofeoluwa.wtf",
	url: "https://mofeoluwa.wtf/",
};

export const menuLinks: { path: string; title: string }[] = [
	{
		path: "/",
		title: "Index",
	},
	{
		path: "/posts/",
		title: "Writing",
	},
	{
		path: "/zoo/",
		title: "Zoo",
	},
	{
		path: "/about/",
		title: "About",
	},
];

export const expressiveCodeOptions: AstroExpressiveCodeOptions = {
	defaultProps: {
		frame: "code",
	},
	styleOverrides: {
		borderRadius: "2px",
		borderWidth: "1px",
		borderColor: ({ theme }) => (theme.type === "dark" ? "#262624" : "#e2e1da"),
		codeBackground: ({ theme }) => (theme.type === "dark" ? "#161618" : "#f6f5f0"),
		codeFontFamily:
			'"IBM Plex Mono", ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace',
		codeFontSize: "0.78rem",
		codeLineHeight: "1.65",
		codePaddingBlock: "0.9rem",
		codePaddingInline: "1rem",
		frames: {
			frameBoxShadowCssValue: "none",
			editorBackground: ({ theme }) => (theme.type === "dark" ? "#161618" : "#f6f5f0"),
			terminalBackground: ({ theme }) => (theme.type === "dark" ? "#161618" : "#f6f5f0"),
			terminalTitlebarBackground: ({ theme }) => (theme.type === "dark" ? "#1c1c1f" : "#efeee8"),
			terminalTitlebarBorderBottomColor: ({ theme }) =>
				theme.type === "dark" ? "#262624" : "#e2e1da",
			editorTabBarBackground: ({ theme }) => (theme.type === "dark" ? "#1c1c1f" : "#efeee8"),
			editorActiveTabBackground: ({ theme }) => (theme.type === "dark" ? "#161618" : "#f6f5f0"),
			editorActiveTabIndicatorTopColor: ({ theme }) =>
				theme.type === "dark" ? "#ef5a4b" : "#d13b2e",
			editorTabBarBorderBottomColor: ({ theme }) =>
				theme.type === "dark" ? "#262624" : "#e2e1da",
			inlineButtonBackground: ({ theme }) => (theme.type === "dark" ? "#1f1f22" : "#efeee8"),
			inlineButtonBorder: ({ theme }) => (theme.type === "dark" ? "#343430" : "#d8d7cf"),
			inlineButtonForeground: ({ theme }) => (theme.type === "dark" ? "#b8b7ae" : "#4f4f4a"),
			inlineButtonBackgroundHoverOrFocusOpacity: "0.95",
			tooltipSuccessBackground: ({ theme }) => (theme.type === "dark" ? "#ef5a4b" : "#d13b2e"),
			tooltipSuccessForeground: "#ffffff",
		},
		uiFontFamily:
			'"IBM Plex Mono", ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace',
		uiFontSize: "0.68rem",
		uiLineHeight: "inherit",
	},
	themeCssSelector(theme, { styleVariants }) {
		if (styleVariants.length >= 2) {
			const baseTheme = styleVariants[0]?.theme;
			const altTheme = styleVariants.find((v) => v.theme.type !== baseTheme?.type)?.theme;
			if (theme === baseTheme || theme === altTheme) return `[data-theme='${theme.type}']`;
		}
		return `[data-theme="${theme.name}"]`;
	},
	themes: ["vitesse-dark", "vitesse-light"],
	useThemedScrollbars: false,
};
