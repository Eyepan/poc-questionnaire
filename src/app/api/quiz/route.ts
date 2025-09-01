import { readDB, writeDB } from "@/db";
import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";

function randomDelay() {
	return Math.floor(Math.random() * 12_000) + 12_000;
}

const QUESTIONS = [
	{
		question: "What is the capital city of France?",
		options: ["Berlin", "Madrid", "Paris", "Rome"],
		answer: 2,
	},
	{
		question: "Who wrote the play 'Romeo and Juliet'?",
		options: [
			"William Shakespeare",
			"Charles Dickens",
			"Jane Austen",
			"Mark Twain",
		],
		answer: 0,
	},
	{
		question: "What is the largest planet in our Solar System?",
		options: ["Earth", "Jupiter", "Mars", "Venus"],
		answer: 1,
	},
	{
		question: "Which element has the chemical symbol 'O'?",
		options: ["Gold", "Oxygen", "Silver", "Iron"],
		answer: 1,
	},
	{
		question: "In which year did the first man land on the moon?",
		options: ["1965", "1969", "1972", "1959"],
		answer: 1,
	},
];

export async function GET() {
	try {
		const questions = QUESTIONS.map(({ question, options }) => ({
			question,
			options,
		}));
		return NextResponse.json(questions);
	} catch (e) {
		return NextResponse.json([], { status: 200 });
	}
}

export async function POST(req: NextRequest) {
	const body = await req.json();
	const delayAmount = randomDelay();
	await new Promise((resolve) => setTimeout(resolve, delayAmount));
	const data = readDB();
	if (!body.name || !Array.isArray(body.answers)) {
		return NextResponse.json({ error: "Invalid submission." }, { status: 400 });
	}
	let score = 0;
	QUESTIONS.forEach((q, idx) => {
		if (body.answers[idx] === q.answer) score++;
	});

	const timeTaken =
		typeof body.timeTaken === "number"
			? body.timeTaken + delayAmount
			: undefined;

	data.push({ name: body.name, answers: body.answers, score, timeTaken });
	writeDB(data);
	if (Math.random() < 0.3) {
		return NextResponse.json(
			{ message: "something went wrong, please refresh the page" },
			{ status: 200 },
		);
	}
	return NextResponse.json({ success: true, score });
}
