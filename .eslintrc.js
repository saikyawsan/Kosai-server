module.exports = {
  root: true,
  // This tells ESLint to load the config from the package `eslint-config-custom`
  extends: ["eslint:recommended", "turbo"],
  settings: {
    next: {
      rootDir: ["apps/docs", "apps/web"],
    },
  },
  rules: {
    "no-unused-vars": "warn",
    "no-console": "warn",
  }
};
