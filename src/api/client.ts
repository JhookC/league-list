import { BASE_URL } from "@/shared/constants";

const DEFAULT_TIMEOUT_MS = 10_000;

class ApiError extends Error {
	status: number;
	statusText: string;

	constructor(status: number, statusText: string, message?: string) {
		super(message ?? `${status} ${statusText}`);
		this.name = "ApiError";
		this.status = status;
		this.statusText = statusText;
	}
}

export async function apiFetch<T>(endpoint: string, timeoutMs = DEFAULT_TIMEOUT_MS): Promise<T> {
	const url = `${BASE_URL}${endpoint}`;
	const controller = new AbortController();
	const timeoutId = setTimeout(() => controller.abort(), timeoutMs);

	try {
		const response = await fetch(url, { signal: controller.signal });

		if (!response.ok) {
			throw new ApiError(response.status, response.statusText);
		}

		const data: T = await response.json();
		return data;
	} finally {
		clearTimeout(timeoutId);
	}
}
