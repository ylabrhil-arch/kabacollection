import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { SITE, SEO_PRODUCTS, getSeoMetadata, getStructuredData } from './seo.config.js'

function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
}

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

function setMeta(html, attribute, key, content) {
  const pattern = new RegExp(`<meta\\s+${attribute}=["']${escapeRegExp(key)}["'][^>]*>`, 'i')
  const tag = `<meta ${attribute}="${key}" content="${escapeHtml(content)}" />`
  return pattern.test(html)
    ? html.replace(pattern, tag)
    : html.replace('</head>', `  ${tag}\n</head>`)
}

function removeMeta(html, attribute, key) {
  const pattern = new RegExp(`\\s*<meta\\s+${attribute}=["']${escapeRegExp(key)}["'][^>]*>`, 'i')
  return html.replace(pattern, '')
}

function renderSeoHtml(baseHtml, metadata) {
  let html = baseHtml
    .replace(/<html lang=["'][^"']*["']>/i, `<html lang="${metadata.lang}">`)
    .replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtml(metadata.title)}</title>`)
    .replace(/<link\s+rel=["']canonical["'][^>]*>/i, `<link rel="canonical" href="${escapeHtml(metadata.canonical)}" />`)

  html = setMeta(html, 'name', 'description', metadata.description)
  html = setMeta(html, 'name', 'robots', metadata.robots)
  html = setMeta(html, 'name', 'twitter:card', 'summary_large_image')
  html = setMeta(html, 'name', 'twitter:title', metadata.title)
  html = setMeta(html, 'name', 'twitter:description', metadata.description)
  html = setMeta(html, 'name', 'twitter:image', metadata.image)
  html = setMeta(html, 'name', 'twitter:image:alt', metadata.imageAlt)
  html = setMeta(html, 'property', 'og:type', metadata.kind === 'product' ? 'product' : 'website')
  html = setMeta(html, 'property', 'og:title', metadata.title)
  html = setMeta(html, 'property', 'og:description', metadata.description)
  html = setMeta(html, 'property', 'og:url', metadata.canonical)
  html = setMeta(html, 'property', 'og:image', metadata.image)
  html = setMeta(html, 'property', 'og:image:alt', metadata.imageAlt)
  html = setMeta(html, 'property', 'og:locale', metadata.lang === 'fr' ? 'fr_MA' : 'en_MA')

  if (metadata.product) {
    html = setMeta(html, 'property', 'product:price:amount', String(metadata.product.price))
    html = setMeta(html, 'property', 'product:price:currency', 'MAD')
    html = removeMeta(html, 'property', 'og:image:width')
    html = removeMeta(html, 'property', 'og:image:height')
  } else {
    html = removeMeta(html, 'property', 'product:price:amount')
    html = removeMeta(html, 'property', 'product:price:currency')
  }

  const structuredData = getStructuredData(metadata)
  const structuredDataPattern = /\s*<script\s+id=["']seo-structured-data["'][^>]*>[\s\S]*?<\/script>/i
  if (structuredData) {
    const json = JSON.stringify(structuredData).replaceAll('<', '\\u003c')
    const script = `\n  <script id="seo-structured-data" type="application/ld+json">${json}</script>`
    html = structuredDataPattern.test(html)
      ? html.replace(structuredDataPattern, script)
      : html.replace('</head>', `${script}\n</head>`)
  } else {
    html = html.replace(structuredDataPattern, '')
  }

  return html
}

function prerenderSeoRoutes() {
  return {
    name: 'prerender-seo-routes',
    apply: 'build',
    async closeBundle() {
      const outputDir = resolve('dist')
      const indexPath = resolve(outputDir, 'index.html')
      const baseHtml = await readFile(indexPath, 'utf8')
      await writeFile(indexPath, renderSeoHtml(baseHtml, getSeoMetadata('/', 'en')))

      const routes = [
        '/about',
        '/new-arrivals',
        '/gallery',
        '/cart',
        '/admin',
        ...SEO_PRODUCTS.map((product) => `/product/${product.slug}`),
      ]

      for (const route of routes) {
        const routePath = resolve(outputDir, `${route.slice(1)}.html`)
        await mkdir(resolve(routePath, '..'), { recursive: true })
        await writeFile(routePath, renderSeoHtml(baseHtml, getSeoMetadata(route, 'en')))
      }

      const sitemapUrls = [
        `${SITE.url}/`,
        ...SEO_PRODUCTS.map((product) => `${SITE.url}/product/${product.slug}`),
      ]
      const sitemap = [
        '<?xml version="1.0" encoding="UTF-8"?>',
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
        ...sitemapUrls.map((url) => `  <url><loc>${escapeHtml(url)}</loc></url>`),
        '</urlset>',
        '',
      ].join('\n')
      await writeFile(resolve(outputDir, 'sitemap.xml'), sitemap)
      await writeFile(resolve(outputDir, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE.url}/sitemap.xml\n`)
    },
  }
}

function inlineAppCss() {
  return {
    name: 'inline-app-css',
    apply: 'build',
    enforce: 'post',
    generateBundle(_options, bundle) {
      const htmlAsset = Object.values(bundle).find(asset => asset.type === 'asset' && asset.fileName === 'index.html')
      const cssAssets = Object.values(bundle).filter(asset => asset.type === 'asset' && asset.fileName.endsWith('.css'))

      if (!htmlAsset || cssAssets.length === 0) return

      let html = String(htmlAsset.source)
      for (const cssAsset of cssAssets) {
        const escapedFileName = cssAsset.fileName.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
        const stylesheetTag = new RegExp(`<link[^>]+href="/${escapedFileName}"[^>]*>`)
        const css = typeof cssAsset.source === 'string'
          ? cssAsset.source
          : new TextDecoder().decode(cssAsset.source)
        html = html.replace(stylesheetTag, `<style>${css}</style>`)
        delete bundle[cssAsset.fileName]
      }
      htmlAsset.source = html
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), inlineAppCss(), prerenderSeoRoutes()],
})
