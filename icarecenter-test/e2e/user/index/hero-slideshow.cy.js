describe("Home hero background slideshow", () => {
  it("alternates between the two hero worship images every minute and keeps text left-aligned", () => {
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

    cy.viewport(1440, 900);
    cy.clock(Date.now(), ["setInterval", "clearInterval"]);
    cy.visit("/");

    cy.get(".fixed.inset-0.z-50", { timeout: 10_000 }).should("not.exist");
    cy.contains("Welcome to", { timeout: 10_000 }).should("be.visible");

    cy.get("#hero h1").then(($h1) => {
      const rect = $h1[0].getBoundingClientRect();
      expect(rect.left).to.be.greaterThan(16);
      expect(rect.right).to.be.lessThan(700);
    });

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

    // Stays on image 1 before 1 minute elapses
    cy.tick(59_000);
    cy.get('#hero img[src="/hero-worship-1.jpg"]').should(
      "have.attr",
      "data-hero-active",
      "true",
    );

    // Switches to image 2 at 1 minute
    cy.tick(1000);
    cy.get('#hero img[src="/hero-worship-2.jpg"]').should(
      "have.attr",
      "data-hero-active",
      "true",
    );
    cy.get('#hero img[src="/hero-worship-1.jpg"]').should(
      "have.attr",
      "data-hero-active",
      "false",
    );

    // Switches back to image 1 after another minute
    cy.tick(60_000);
    cy.get('#hero img[src="/hero-worship-1.jpg"]').should(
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
