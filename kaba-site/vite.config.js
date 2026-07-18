import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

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
  plugins: [react(), inlineAppCss()],
})
