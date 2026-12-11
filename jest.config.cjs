module.exports = {
  testEnvironment: "jsdom",
  setupFilesAfterEnv: ["<rootDir>/jest.setup.js"],
  moduleNameMapper: { "\\.(css)$": "<rootDir>/__mocks__/styleMock.js" },
  collectCoverageFrom: ["src/**/*.{js,jsx}", "!src/main.jsx"],
};
