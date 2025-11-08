import type { MetadataRoute } from 'next'

const baseUrl = 'https://mindfultrading.co'

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [''] // single-page app sections are handled via anchors
  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date()
  }))
}
