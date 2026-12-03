import { type ChangeEvent, useState } from "react";
import { SummaryPanel } from "./SummaryPanel";
import { useSummary } from "./use-summary";

const ORGANIZATIONS = [
  { id: "cedar", name: "Cedar Works" },
  { id: "northstar", name: "Northstar Labs" },
  { id: "harbor", name: "Harbor Studio" },
] as const;
const DEFAULT_ORGANIZATION = ORGANIZATIONS[0];

export function App() {
  const [organization, setOrganization] =
    useState<(typeof ORGANIZATIONS)[number]>(DEFAULT_ORGANIZATION);
  const { id, name } = organization;
  const state = useSummary(id);

  function selectOrganization(event: ChangeEvent<HTMLSelectElement>) {
    const selectedId = event.currentTarget.value;
    const selected = ORGANIZATIONS.find((option) => option.id === selectedId);
    if (selected) setOrganization(selected);
  }

  return (
    <main>
      <header className="dashboard-header">
        <h1>Organization dashboard</h1>
        <div className="organization-picker">
          <label htmlFor="organization">Organization</label>
          <select id="organization" value={id} onChange={selectOrganization}>
            {ORGANIZATIONS.map(({ id: optionId, name: optionName }) => (
              <option key={optionId} value={optionId}>
                {optionName}
              </option>
            ))}
          </select>
        </div>
      </header>
      <section className="summary" aria-labelledby="summary-heading">
        <h2 id="summary-heading">{name} summary</h2>
        <SummaryPanel state={state} />
      </section>
    </main>
  );
}
