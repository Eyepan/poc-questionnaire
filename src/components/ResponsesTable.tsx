import { useEffect, useState } from "react";
import type { Ranking } from "../app/api/quiz/rankings/route";

export function ResponsesTable() {
	const [responses, setResponses] = useState<Ranking[]>([]);
	const [fetching, setFetching] = useState(false);

	useEffect(() => {
		setFetching(true);
		fetch("/api/quiz/rankings")
			.then((res) => res.json())
			.then((data) => setResponses(Array.isArray(data) ? data : []))
			.catch(() => setResponses([]))
			.finally(() => setFetching(false));
	}, []);

	return (
		<div className="w-full bg-white p-6 rounded-lg shadow mt-8">
			<h2 className="text-lg font-bold mb-4">Rankings</h2>
			{fetching ? (
				<div>Loading...</div>
			) : responses.length === 0 ? (
				<div className="text-gray-500">No responses yet.</div>
			) : (
				<div className="overflow-x-auto">
					<table className="min-w-full border text-sm">
						<thead>
							<tr>
								<th className="border px-2 py-1">Rank</th>
								<th className="border px-2 py-1">Name</th>
								<th className="border px-2 py-1">Score</th>
							</tr>
						</thead>
						<tbody>
							{responses.map((resp) => (
								<tr key={resp.name + resp.rank}>
									<td className="border px-2 py-1 font-bold">{resp.rank}</td>
									<td className="border px-2 py-1">{resp.name}</td>
									<td className="border px-2 py-1">{resp.score}</td>
								</tr>
							))}
						</tbody>
					</table>
				</div>
			)}
		</div>
	);
}
