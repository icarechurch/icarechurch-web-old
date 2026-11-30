describe("Static asset fallback", () => {
  it("does not route missing JavaScript assets through SSR HTML", () => {
    cy.readFile("../icarecenter-frontend/package.json").then((packageSource) => {
      expect(packageSource).to.include('"build": "next build"');
      expect(packageSource).not.to.include('"build": "vite build"');
    });

    cy.readFile("../icarecenter-frontend/netlify.toml").then((netlifyConfig) => {
      expect(netlifyConfig).not.to.include('to = "/assets/:splat"');
      expect(netlifyConfig).not.to.include('to = "/.netlify/functions/ssr"');
      expect(netlifyConfig).to.include('publish = ".next"');
    });
  });
});
