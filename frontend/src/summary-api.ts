export type OrganizationSummary = {
  organizationId: string;
  metrics: { openAlerts: number; activeDevices: number };
};

export async function fetchSummary(organizationId: string): Promise<OrganizationSummary> {
  const path = `/api/organizations/${encodeURIComponent(organizationId)}/summary`;
  const response = await fetch(path);
  if (!response.ok) throw new Error(`Could not load summary (HTTP ${response.status}).`);
  return response.json();
}
