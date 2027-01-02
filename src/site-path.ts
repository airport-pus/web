// Next adds basePath to <Link> routes. Static assets need the prefix explicitly.
export function withBasePath(path: `/${string}`) {
  return `${process.env.NEXT_PUBLIC_BASE_PATH ?? ''}${path}`;
}
