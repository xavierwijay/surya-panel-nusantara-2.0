// @ts-check
export const productionOrigin = "https://www.panelsuryasolo.com";

// A release requires an explicit opt-in. NODE_ENV also equals production on preview builds.
/** @param {NodeJS.ProcessEnv} environment */
export function publicationEnabled(environment) {
  return (
    environment.VERCEL_ENV === "production" && environment.SPN_INDEXABLE_ORIGIN === productionOrigin
  );
}

/** @param {string} url */
export function includeInSitemap(url) {
  return !["/projects", "/404", "/404.html"].includes(new URL(url).pathname.replace(/\/$/, ""));
}
