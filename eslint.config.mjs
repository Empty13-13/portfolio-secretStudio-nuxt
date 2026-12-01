// @ts-check
import withNuxt from "./.nuxt/eslint.config.mjs";

export default withNuxt({
  ignores: ["dist/**", "node_modules/**", "src/dict/**"],
  rules: {
    "vue/multi-word-component-names": 0,
    "vue/no-multiple-template-root": 0,
    "vue/html-self-closing": 0,
    "vue/no-empty-rulesets": 0,
    eqeqeq: "error",
    curly: "error",
  },
});
