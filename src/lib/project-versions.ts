import pkg from "../../package.json";

const clean = (version: string) => version.replace(/^[^\d]*/, "");

/**
 * Versions shown in the hero badges, taken straight from package.json so they
 * always match what is actually installed on the next build.
 */
export const PROJECT_VERSIONS = {
  next: clean(pkg.dependencies.next),
  react: clean(pkg.dependencies.react),
  typescript: clean(pkg.devDependencies.typescript),
  license: "MIT",
};
