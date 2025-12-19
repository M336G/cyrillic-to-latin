/**
 * Welcome to Cloudflare Workers! This is your first worker.
 *
 * - Run `npm run dev` in your terminal to start a development server
 * - Open a browser tab at http://localhost:8787/ to see your worker in action
 * - Run `npm run deploy` to publish your worker
 *
 * Learn more at https://developers.cloudflare.com/workers/
 */

export const TRANSLITERATE = {
	// Cyrillic -> Latin (uppercase)
	А: "A",
	Б: "B",
	В: "V",
	Г: "G",
	Д: "D",
	Е: "YE",
	З: "Z",
	И: "I",
	Й: "Y",
	К: "K",
	Л: "L",
	М: "M",
	Н: "N",
	О: "O",
	П: "P",
	Р: "R",
	С: "S",
	Т: "T",
	У: "U",
	Ф: "F",
	Х: "KH",
	Ц: "C",
	Ы: "Y",
	Щ: "SCH",
	Ё: "YO",
	Ж: "ZH",
	Ч: "CH",
	Ш: "SH",
	Ю: "YU",
	Я: "YA",
	Ь: "'",
	Ъ: '"',

	// Cyrillic -> Latin (lowercase)
	а: "a",
	б: "b",
	в: "v",
	г: "g",
	д: "d",
	е: "ye",
	з: "z",
	и: "i",
	й: "y",
	к: "k",
	л: "l",
	м: "m",
	н: "n",
	о: "o",
	п: "p",
	р: "r",
	с: "s",
	т: "t",
	у: "u",
	ф: "f",
	х: "kh",
	ц: "c",
	ы: "y",
	щ: "sch",
	ё: "yo",
	ж: "zh",
	ч: "ch",
	ш: "sh",
	ю: "yu",
	я: "ya",
	ь: "'",
	ъ: '"',
};

export default {
	async fetch(request) {
		// Get the "string" query parameter from the URL
		const string = new URL(request.url).searchParams.get("string")?.trim();

		// Make sure the "string" query parameter is provided (and not just nothing)
		if (!string)
			return new Response("Please provide a \"string\" query parameter.", { status: 400 });

		let transliteratedString = "";

		// Go through every character in the provided string and try to transliterate it from Latin to Cyrillic
		for (const character of string)
			transliteratedString += TRANSLITERATE[character] || character;

		// Return the transliterated string as the response
		return new Response(transliteratedString);
	},
};