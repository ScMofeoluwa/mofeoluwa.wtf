import RobotoMonoBold from "@/assets/roboto-mono-700.ttf";
import RobotoMono from "@/assets/roboto-mono-regular.ttf";
import { siteConfig } from "@/site.config";
import { Resvg } from "@resvg/resvg-js";
import satori, { type SatoriOptions } from "satori";
import { html } from "satori-html";

const ogOptions: SatoriOptions = {
	fonts: [
		{
			data: Buffer.from(RobotoMono),
			name: "Roboto Mono",
			style: "normal",
			weight: 400,
		},
		{
			data: Buffer.from(RobotoMonoBold),
			name: "Roboto Mono",
			style: "normal",
			weight: 700,
		},
	],
	height: 630,
	width: 1200,
};

const markup = () =>
	html`<div tw="flex flex-col w-full h-full bg-[#0c0c0e] p-12">
		<div tw="flex flex-col w-full h-full bg-[#131315] border border-[#343430] p-16 items-center justify-center">
			<div tw="flex items-center mb-8">
				<span tw="bg-[#ef5a4b] text-white text-xl font-bold px-4 py-1 mr-4">VOL. 01</span>
				<span tw="text-[#9a9990] text-2xl">${siteConfig.title}</span>
			</div>
			<h1 tw="text-7xl font-bold text-[#f1f0ea] mb-5">Mofeoluwa Lijadu</h1>
			<p tw="text-2xl text-[#9a9990]">Golang engineer · co-founder of theCloaq</p>
		</div>
	</div>`;

export async function GET() {
	const svg = await satori(markup(), ogOptions);
	const png = new Resvg(svg).render().asPng();
	return new Response(new Uint8Array(png), {
		headers: {
			"Cache-Control": "public, max-age=31536000, immutable",
			"Content-Type": "image/png",
		},
	});
}
