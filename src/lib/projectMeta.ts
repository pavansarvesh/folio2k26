import type { Project } from "../data/projects";

export function projectRole(tech: string[]) {
	const stack = tech.join(" ").toLowerCase();
	if (stack.includes("tensorflow") || stack.includes("artificial intelligence"))
		return "Machine learning";
	if (stack.includes("sockets") || stack.includes("c/c++")) return "Systems";
	return "Full-stack";
}

export function projectFocus(tech: string[]) {
	const stack = tech.join(" ").toLowerCase();
	if (stack.includes("tensorflow") || stack.includes("artificial intelligence"))
		return "Applied ML pipeline";
	if (stack.includes("sockets") || stack.includes("c/c++"))
		return "Networking fundamentals";
	return "End-to-end product";
}

export function projectCaseNumber(index: number) {
	return `CASE ${String(index + 1).padStart(2, "0")}`;
}

export function projectCaseIndex(projects: Project[], slug?: string) {
	const index = projects.findIndex((project) => project.slug === slug);
	return index < 0 ? 0 : index;
}
