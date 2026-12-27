import { docsRoutes } from '../../shared/docs-routes'

export function sortNavigation<T extends { path?: string }>(items: T[]): T[] {
  const rank = (path?: string) => {
    const index = docsRoutes.indexOf(path || '')
    return index === -1 ? docsRoutes.length : index
  }

  return [...items].sort((a, b) => rank(a.path) - rank(b.path))
}
