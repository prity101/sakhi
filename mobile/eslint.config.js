const { createConfig } = require("eslint-config-universe");

module.exports = createConfig({
  extends: ["universe/native", "universe/shared/typescript-analysis"],
});

