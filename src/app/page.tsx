"use client";
import { useEffect, useState } from "react";
import { QuizComponent } from "../components/QuizComponent";
import { ResponsesTable } from "../components/ResponsesTable";
import { StartQuizForm } from "../components/StartQuizForm";
import type { Question } from "../models";

export default function Home() {
	const [name, setName] = useState("");
	const [started, setStarted] = useState(false);
	const [startTime, setStartTime] = useState<number | null>(null);
	const [current, setCurrent] = useState(0);
	const [answers, setAnswers] = useState<number[]>([]);
	const [questions, setQuestions] = useState<Question[]>([]);
	const [questionsLoading, setQuestionsLoading] = useState(true);
	const [questionsError, setQuestionsError] = useState("");
	const [submitted, setSubmitted] = useState(false);
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState("");

	useEffect(() => {
		let mounted = true;
		const fetchQuestions = async () => {
			setQuestionsLoading(true);
			setQuestionsError("");
			try {
				const res = await fetch("/api/quiz");
				if (!res.ok)
					throw new Error(`Failed to load questions (${res.status})`);
				const data = await res.json();
				if (mounted) setQuestions(data ?? []);
			} catch (e) {
				if (mounted)
					setQuestionsError(
						"Unable to load questions. Please try again later.",
					);
			} finally {
				if (mounted) setQuestionsLoading(false);
			}
		};
		fetchQuestions();
		return () => {
			mounted = false;
		};
	}, []);

	const handleStart = (e: React.FormEvent) => {
		e.preventDefault();
		if (!name.trim()) {
			setError("Please enter your name.");
			return;
		}
		setError("");
		setStarted(true);
		setStartTime(Date.now());
	};

	const handleAnswer = (selected: number) => {
		setAnswers((prev) => {
			const updated = [...prev];
			updated[current] = selected;
			return updated;
		});
	};

	const handleNext = () => {
		if (answers[current] === undefined) {
			setError("Please select an answer.");
			return;
		}
		setError("");
		if (current < questions.length - 1) {
			setCurrent((c) => c + 1);
		} else {
			handleSubmit();
		}
	};

	const handleSubmit = async () => {
		setLoading(true);
		setError("");
		try {
			// Send only name and answers; server will calculate score
			const timeTaken = startTime ? Date.now() - startTime : 0;
			const payload = { name, answers, timeTaken };
			const res = await fetch("/api/quiz", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify(payload),
			});
			if (!res.ok) {
				let errMsg = "Failed to submit";
				try {
					const err = await res.json();
					if (err?.error) errMsg = err.error;
				} catch {}
				throw new Error(errMsg);
			}
			setSubmitted(true);
		} catch (e) {
			if (e instanceof Error) {
				setError(e.message || "Submission failed. Please try again.");
			} else {
				setError("Submission failed. Please try again.");
			}
		} finally {
			setLoading(false);
		}
	};

	if (submitted) {
		return (
			<div className="flex flex-col items-center justify-center min-h-screen bg-gray-50">
				<div className="bg-white p-8 rounded-lg shadow-md flex flex-col items-center w-full max-w-md mb-8 mt-8">
					<h1 className="text-2xl font-bold mb-4">
						Thank you for completing the quiz!
					</h1>
					<p className="text-lg">Your responses have been recorded.</p>
				</div>
				<div className="w-full max-w-2xl flex flex-col items-center">
					<ResponsesTable />
				</div>
			</div>
		);
	}

	return (
		<div className="flex flex-col items-center justify-center min-h-screen bg-gray-50">
			{!started ? (
				<div className="w-full max-w-2xl flex flex-col items-center">
					<StartQuizForm
						name={name}
						setName={setName}
						error={error}
						onStart={handleStart}
					/>
					<ResponsesTable />
				</div>
			) : (
				<QuizComponent
					questionsLoading={questionsLoading}
					questionsError={questionsError}
					questions={questions}
					current={current}
					answers={answers}
					handleAnswer={handleAnswer}
					error={error}
					loading={loading}
					handleNext={handleNext}
				/>
			)}
		</div>
	);
}
