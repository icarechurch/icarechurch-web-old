describe("Single initial loading screen", () => {
  it("loads all public data once and never shows the loading screen again when navigating", () => {
    const resourceCounts = {};

    cy.intercept("POST", "**/functions/v1/content-data", (request) => {
      const resource = request.body?.resource ?? "unknown";
      resourceCounts[resource] = (resourceCounts[resource] ?? 0) + 1;

      if (resource === "church-info") {
        request.reply({
          body: {
            data: {
              id: "church-info",
              church_name: "I Care Center - The Refuge Church",
              pastor_name: "Pastor Test",
              city: "Olongapo City",
            },
          },
        });
        return;
      }

      if (resource === "pastors") {
        request.reply({
          body: {
            data: [
              {
                id: "pastor-1",
                name: "Pastor Test",
                title: "Senior Pastor",
                bio: "Bio",
                image_url: null,
                phone: null,
                email: null,
                facebook_url: null,
                sort_order: 0,
              },
            ],
          },
        });
        return;
      }

      if (resource === "giving") {
        request.reply({
          body: {
            data: {
              id: "giving-1",
              donation_platform_name: "Online Giving",
              donation_platform_url: null,
              gcash_qr_url: null,
            },
          },
        });
        return;
      }

      if (resource === "event-popup") {
        request.reply({
          body: {
            data: {
              id: "popup-1",
              is_enabled: false,
              event_id: null,
              updated_at: "2026-01-01T00:00:00.000Z",
            },
          },
        });
        return;
      }

      request.reply({ body: { data: [] } });
    }).as("contentData");

    cy.intercept("POST", "**/functions/v1/youtube-livestream", {
      body: { data: { status: "offline", checkedAt: null } },
    });

    cy.viewport(1440, 900);
    cy.visit("/");
    cy.contains("Welcome to", { timeout: 10_000 }).should("be.visible");
    cy.get(".fixed.inset-0.z-50.bg-white").should("not.exist");

    // Track if the full-screen loading overlay ever re-appears after initial load.
    cy.window().then((win) => {
      win.__loadingOverlayReappeared = false;
      const observer = new win.MutationObserver(() => {
        if (win.document.querySelector(".fixed.inset-0.z-50.bg-white")) {
          win.__loadingOverlayReappeared = true;
        }
      });
      observer.observe(win.document.body, {
        childList: true,
        subtree: true,
      });
      win.__loadingObserver = observer;
    });

    // Switch from Hero to About
    cy.get('#hero a[href="/about"]').first().click();
    cy.location("pathname").should("equal", "/about");
    cy.contains("Our History").should("be.visible");
    cy.contains("Pastor Test").should("be.visible");

    // Switch through remaining public pages and back to Home
    for (const [href, heading] of [
      ["/services", "Service Times"],
      ["/ministries", "Our Ministries"],
      ["/events", "Upcoming Events"],
      ["/sermons", "Latest Sermons"],
      ["/giving", "Giving"],
      ["/contact", "Get In Touch"],
    ]) {
      cy.get(`a[href="${href}"]`).first().click();
      cy.location("pathname").should("equal", href);
      cy.contains(heading).should("be.visible");
    }

    // Open About dropdown to navigate to Photo Gallery, then back to Home
    cy.contains("button", "About").trigger("pointermove", {
      pointerType: "mouse",
    });
    cy.get('ul.bg-popover a[href="/gallery"]').click();
    cy.location("pathname").should("equal", "/gallery");
    cy.contains("Photo Gallery").should("be.visible");

    cy.get('a[href="/"]').first().click();
    cy.location("pathname").should("equal", "/");
    cy.contains("Welcome to").should("be.visible");

    cy.window().then((win) => {
      win.__loadingObserver?.disconnect();
      expect(win.__loadingOverlayReappeared).to.equal(false);
    });

    cy.then(() => {
      expect(resourceCounts["church-info"]).to.equal(1);
      expect(resourceCounts.ministries).to.equal(1);
      expect(resourceCounts.events).to.equal(1);
      expect(resourceCounts["service-times"]).to.equal(1);
      expect(resourceCounts.pastors).to.equal(1);
      expect(resourceCounts.gallery).to.equal(1);
      expect(resourceCounts.sermons).to.equal(1);
      expect(resourceCounts.giving).to.equal(1);
      expect(resourceCounts["event-popup"]).to.equal(1);
    });
  });
});
