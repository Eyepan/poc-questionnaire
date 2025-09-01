export interface QuizResponse {
	teamName: string;
	attuid: string;
	name: string;
	jobTitle: string;
	experience: string;
	location: string;
}

export type Question = { question: string; options: string[] };
