describe("Public page tracking", () => {
  it("does not record a visit when running on localhost", () => {
    let trackedVisits = 0;

    cy.intercept("POST", "**/functions/v1/analytics-data", (request) => {
      if (request.body?.operation === "track-visit") {
        trackedVisits += 1;
        request.reply({ body: { data: null } });
        return;
      }

      request.continue();
    }).as("analyticsRequest");

    cy.visit("/about", {
      onBeforeLoad(window) {
        window.localStorage.removeItem("analytics_consent");
      },
    });

    cy.location("pathname").should("equal", "/about");
    cy.wait(500).then(() => {
      expect(trackedVisits).to.equal(0);
    });
  });
});
