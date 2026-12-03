Rails.application.routes.draw do
  get "/api/organizations/:organization_id/summary", to: "summaries#show"
end
