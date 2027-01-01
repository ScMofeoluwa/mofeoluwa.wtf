import fs from "node:fs";
import path from "node:path";
import RobotoMonoBold from "@/assets/roboto-mono-700.ttf";
import RobotoMono from "@/assets/roboto-mono-regular.ttf";
import { siteConfig } from "@/site.config";
import { Resvg } from "@resvg/resvg-js";
import satori, { type SatoriOptions } from "satori";
import { html } from "satori-html";

const logoPath = path.resolve(process.cwd(), "src/assets/pain.jpg");
const logoDataUri = `data:image/jpeg;base64,${fs.readFileSync(logoPath).toString("base64")}`;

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
	html`<div tw="flex flex-col w-full h-full bg-[#0c0c0e] p-10">
		<div tw="flex flex-col w-full h-full bg-[#131315] border border-[#343430] p-12 justify-between">
			<div tw="flex items-center justify-between w-full border-b border-[#232321] pb-6">
				<div tw="flex items-center">
					<span tw="bg-[#ef5a4b] text-white text-xl font-bold px-4 py-1 mr-4">VOL. 01</span>
					<span tw="text-[#9a9990] text-2xl">${siteConfig.title}</span>
				</div>
				<span tw="text-[#9a9990] text-xl">Golang · Systems · Writing</span>
			</div>
			<div tw="flex items-center justify-between w-full">
				<div tw="flex flex-col max-w-[740px]">
					<h1 tw="text-6xl font-bold leading-tight text-[#f1f0ea] mb-4">Mofeoluwa Lijadu</h1>
					<p tw="text-2xl text-[#9a9990] leading-relaxed">
						Golang engineer, co-founder of theCloaq. Writing notes on Go and planning to own a zoo.
					</p>
				</div>
				<img
					height="220"
					width="156"
					src="${logoDataUri}"
					tw="border border-[#343430]"
					style="object-fit: cover; object-position: top;"
				/>
			</div>
			<div tw="flex items-center justify-between w-full border-t border-[#232321] pt-6">
				<span tw="text-xl text-[#ef5a4b]">hardwork is my only jutsu</span>
				<span tw="text-xl text-[#9a9990]">${siteConfig.title}</span>
			</div>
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
