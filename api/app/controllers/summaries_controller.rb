class SummariesController < ActionController::API
  FIXTURES = {
    "cedar" => { delay: 0.12, metrics: { openAlerts: 8, activeDevices: 103 } },
    "northstar" => { delay: 3.2, metrics: { openAlerts: 27, activeDevices: 418 } },
    "harbor" => { delay: 3.2, metrics: nil }
  }.freeze

  def show
    response.headers["Cache-Control"] = "no-store"
    organization_id = params[:organization_id]
    fixture = FIXTURES[organization_id]
    return render json: { error: "Organization not found" }, status: 404 unless fixture

    # Fixed delays simulate upstream behavior and make the interview scenario repeatable.
    sleep fixture.fetch(:delay)
    metrics = fixture.fetch(:metrics)
    return render json: { error: "Metrics temporarily unavailable" }, status: 503 unless metrics

    render json: { organizationId: organization_id, metrics: metrics }
  end
end
