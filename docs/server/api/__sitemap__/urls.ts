import { docsRoutes } from '../../../shared/docs-routes'

export default defineSitemapEventHandler(() => {
  return [{ loc: '/' }, ...docsRoutes.map(loc => ({ loc }))]
})
