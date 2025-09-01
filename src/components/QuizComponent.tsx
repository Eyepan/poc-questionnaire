import type { Question } from "../models";

interface QuizComponentProps {
	questionsLoading: boolean;
	questionsError: string;
	questions: Question[];
	current: number;
	answers: number[];
	handleAnswer: (selected: number) => void;
	error: string;
	loading: boolean;
	handleNext: () => void;
}

export function QuizComponent({
	questionsLoading,
	questionsError,
	questions,
	current,
	answers,
	handleAnswer,
	error,
	loading,
	handleNext,
}: QuizComponentProps) {
	return (
		<div className="bg-white p-8 rounded-lg shadow-md flex flex-col items-center w-full max-w-md">
			{questionsLoading ? (
				<div className="text-center py-10">Loading questions...</div>
			) : questionsError ? (
				<div className="text-red-500">{questionsError}</div>
			) : questions.length === 0 ? (
				<div className="text-center py-10">No questions available.</div>
			) : (
				<>
					<h2 className="text-xl font-semibold mb-4 text-center">
						Question {current + 1} of {questions.length}
					</h2>
					<div className="mb-4 w-full">
						<div className="block text-lg font-medium mb-2 text-center">
							{questions[current]?.question}
						</div>
						<div className="flex flex-col gap-2">
							{questions[current]?.options.map((opt, idx) => (
								<label
									key={opt}
									className={`border rounded px-4 py-2 w-full cursor-pointer flex items-center gap-2 ${
										answers[current] === idx
											? "bg-blue-100 border-blue-500"
											: "border-gray-300"
									}`}
								>
									<input
										type="radio"
										name={`q${current}`}
										checked={answers[current] === idx}
										onChange={() => handleAnswer(idx)}
										className="accent-blue-600"
									/>
									{opt}
								</label>
							))}
						</div>
					</div>
				</>
			)}
			{error && <div className="text-red-500 mb-2">{error}</div>}
			<button
				type="button"
				className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 transition disabled:opacity-50"
				disabled={loading}
				onClick={handleNext}
			>
				{current === questions.length - 1
					? loading
						? "Submitting..."
						: "Submit Quiz"
					: "Next"}
			</button>
		</div>
	);
}
