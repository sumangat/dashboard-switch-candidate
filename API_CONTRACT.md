# Summary API contract

`GET /api/organizations/:organization_id/summary` returns JSON. On success, `organizationId` matches the requested organization and both metrics are numbers.

```json
{
  "organizationId": "cedar",
  "metrics": { "openAlerts": 8, "activeDevices": 103 }
}
```

| ID           | Organization   | Result                                             | Approximate fixture delay |
| ------------ | -------------- | -------------------------------------------------- | ------------------------: |
| `cedar`      | Cedar Works    | 200, 8 open alerts and 103 active devices          |                    120 ms |
| `northstar`  | Northstar Labs | 200, 27 open alerts and 418 active devices         |                     3.2 s |
| `harbor`     | Harbor Studio  | 503, `{"error":"Metrics temporarily unavailable"}` |                     3.2 s |
| Any other ID | Unknown        | 404, `{"error":"Organization not found"}`          |          No fixture delay |

Requests can run at the same time and may finish in a different order than they started. Responses use `Cache-Control: no-store`. The data and delays are fixed for the exercise.
