import { useQuery } from "@tanstack/react-query";
import { fetchAllLeagues } from "@/api/leagues";
import { sampleLeagues } from "@/data/sampleLeagues";
import type { DataSource } from "@/shared/components/DataSourceToggle";
import type { League } from "../types";

export function useLeagues(source: DataSource = "api") {
	const {
		data: leagues = [],
		isPending,
		error,
	} = useQuery<League[]>({
		queryKey: ["leagues", source],
		queryFn: () => (source === "sample" ? Promise.resolve(sampleLeagues) : fetchAllLeagues()),
		staleTime: source === "sample" ? Number.POSITIVE_INFINITY : 5 * 60 * 1000,
	});

	return { leagues, isPending, error };
}
