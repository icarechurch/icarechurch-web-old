describe("Static asset fallback", () => {
  it("does not route missing JavaScript assets through SSR HTML", () => {
    cy.readFile("../icarecenter-frontend/package.json").then((packageSource) => {
      expect(packageSource.scripts.build).to.equal("next build");
    });

    cy.readFile("../icarecenter-frontend/netlify.toml").then((netlifyConfig) => {
      expect(netlifyConfig).not.to.include('to = "/assets/:splat"');
      expect(netlifyConfig).not.to.include('to = "/.netlify/functions/ssr"');
      expect(netlifyConfig).to.include('publish = ".next"');
    });
  });
});
