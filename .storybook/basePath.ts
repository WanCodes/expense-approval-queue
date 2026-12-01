/** GitHub Pages project site base; empty for local Storybook. */
export const STORYBOOK_BASE_PATH = (
  process.env.STORYBOOK_BASE_PATH ?? ""
).replace(/\/?$/, "/");

export function withBasePath(path: string): string {
  const normalized = path.replace(/^\//, "");
  if (!STORYBOOK_BASE_PATH || STORYBOOK_BASE_PATH === "/") {
    return `/${normalized}`;
  }
  return `${STORYBOOK_BASE_PATH}${normalized}`;
}
