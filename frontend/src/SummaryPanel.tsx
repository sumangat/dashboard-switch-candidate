import type { SummaryState } from "./use-summary";

export function SummaryPanel({ state }: { state: SummaryState }) {
  if (state.status === "loading") return <p role="status">Loading summary…</p>;
  if (state.status === "error") return <p role="alert">{state.message}</p>;

  const { openAlerts, activeDevices } = state.summary.metrics;
  return (
    <dl className="metrics">
      <div>
        <dt>Open alerts</dt>
        <dd>{openAlerts}</dd>
      </div>
      <div>
        <dt>Active devices</dt>
        <dd>{activeDevices}</dd>
      </div>
    </dl>
  );
}
