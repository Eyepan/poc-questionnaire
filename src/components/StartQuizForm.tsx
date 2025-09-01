interface StartQuizFormProps {
	name: string;
	setName: (name: string) => void;
	error: string;
	onStart: (e: React.FormEvent) => void;
}

export function StartQuizForm({
	name,
	setName,
	error,
	onStart,
}: StartQuizFormProps) {
	return (
		<form
			onSubmit={onStart}
			className="bg-white p-8 rounded-lg shadow-md flex flex-col items-center w-full max-w-md mb-8"
		>
			<label htmlFor="name" className="text-xl font-semibold mb-4 text-center">
				Enter your name to begin the quiz
			</label>
			<input
				id="name"
				type="text"
				className="border border-gray-300 rounded px-4 py-2 mb-4 w-full text-center focus:outline-none focus:ring-2 focus:ring-blue-400"
				value={name}
				onChange={(e) => setName(e.target.value)}
			/>
			{error && <div className="text-red-500 mb-2">{error}</div>}
			<button
				type="submit"
				className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 transition"
			>
				Start Quiz
			</button>
		</form>
	);
}
