import { useEffect, useState } from "react";
import { fetchSummary, type OrganizationSummary } from "./summary-api";

export type SummaryState =
  | { status: "loading" }
  | { status: "ready"; summary: OrganizationSummary }
  | { status: "error"; message: string };

export function useSummary(organizationId: string): SummaryState {
  const [state, setState] = useState<SummaryState>({ status: "loading" });

  useEffect(() => {
    setState({ status: "loading" });
    fetchSummary(organizationId).then(
      (summary) => setState({ status: "ready", summary }),
      (error: Error) => setState({ status: "error", message: error.message }),
    );
  }, [organizationId]);

  return state;
}
