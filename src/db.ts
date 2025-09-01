export interface Data {
	name: string;
	answers: number[];
	score: number;
	timeTaken?: number;
}

// In-memory global DB. Useful for ephemeral/demo deployments where
// writing to the file system isn't desired or supported (for example,
// serverless pods / some static hosts). This is intentionally simple
// and resets when the process restarts.
let GLOBAL_DB: Data[] = [];

export function readDB(): Data[] {
	return GLOBAL_DB;
}

export function writeDB(data: Data[]) {
	GLOBAL_DB = data;
}
