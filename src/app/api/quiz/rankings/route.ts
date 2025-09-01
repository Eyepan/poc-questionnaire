import { readDB } from "@/db";
import { NextResponse } from "next/server";

export interface Ranking {
	name: string;
	score: number;
	rank: number;
	timeTaken?: number;
}

export async function GET() {
	const data = readDB();
	const results = Array.isArray(data)
		? data
				.filter(
					(entry) =>
						typeof entry.name === "string" && typeof entry.score === "number",
				)
				.sort((a, b) => {
					// Primary: higher score first
					if (b.score !== a.score) return b.score - a.score;
					// Secondary: lower timeTaken (faster) first. Undefined timeTaken considered Infinity
					const ta =
						typeof a.timeTaken === "number"
							? a.timeTaken
							: Number.POSITIVE_INFINITY;
					const tb =
						typeof b.timeTaken === "number"
							? b.timeTaken
							: Number.POSITIVE_INFINITY;
					return ta - tb;
				})
				.map((entry, idx) => ({
					name: entry.name,
					score: entry.score,
					rank: idx + 1,
				}))
		: [];
	return NextResponse.json(results);
}
