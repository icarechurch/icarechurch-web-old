describe("Home hero background slideshow", () => {
  it("alternates between the two hero worship images", () => {
    cy.intercept("OPTIONS", "**/functions/v1/**", {
      statusCode: 204,
      headers: {
        "access-control-allow-headers": "*",
        "access-control-allow-methods": "POST, OPTIONS",
        "access-control-allow-origin": "*",
      },
    });

    cy.intercept("POST", "**/functions/v1/content-data", {
      body: { data: [] },
    });

    cy.intercept("POST", "**/functions/v1/youtube-livestream", {
      body: { data: { status: "offline", checkedAt: null } },
    });

    cy.visit("/");
    cy.contains("Welcome to", { timeout: 10_000 }).should("be.visible");

    cy.get('#hero img[src="/hero-worship-1.jpg"]')
      .should("exist")
      .and(($img) => {
        expect($img[0].complete).to.equal(true);
        expect($img[0].naturalWidth).to.be.greaterThan(0);
      })
      .and("have.attr", "data-hero-active", "true");

    cy.get('#hero img[src="/hero-worship-2.jpg"]')
      .should("exist")
      .and(($img) => {
        expect($img[0].complete).to.equal(true);
        expect($img[0].naturalWidth).to.be.greaterThan(0);
      })
      .and("have.attr", "data-hero-active", "false");

    cy.get('#hero img[src="/hero-worship-2.jpg"]', { timeout: 8000 }).should(
      "have.attr",
      "data-hero-active",
      "true",
    );
    cy.get('#hero img[src="/hero-worship-1.jpg"]').should(
      "have.attr",
      "data-hero-active",
      "false",
    );

    cy.get('#hero img[src="/hero-worship-1.jpg"]', { timeout: 8000 }).should(
      "have.attr",
      "data-hero-active",
      "true",
    );
    cy.get('#hero img[src="/hero-worship-2.jpg"]').should(
      "have.attr",
      "data-hero-active",
      "false",
    );
  });
});
