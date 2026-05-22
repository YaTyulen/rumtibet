import { readFile } from 'node:fs/promises'
import { defineConfig } from 'vite'
import type { Plugin } from 'vite'
import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import babel from '@rolldown/plugin-babel'

function toReactSvgAttrName(name: string) {
  if (name === 'class') {
    return 'className'
  }

  if (name.startsWith('aria-') || name.startsWith('data-')) {
    return name
  }

  return name.replace(/-([a-z])/g, (_, letter: string) => letter.toUpperCase())
}

function getSvgRoot(svg: string) {
  const match = svg.match(/^\s*<svg\s+([^>]*)>([\s\S]*)<\/svg>\s*$/)

  if (!match) {
    throw new Error('SVG file must have a root <svg> element')
  }

  const attrs = Object.fromEntries(
    [...match[1].matchAll(/([:\w-]+)="([^"]*)"/g)].map(([, name, value]) => [
      toReactSvgAttrName(name),
      value,
    ]),
  )

  return {
    attrs,
    content: match[2],
  }
}

function svgReactPlugin(): Plugin {
  return {
    name: 'local-svg-react',
    enforce: 'pre',
    async load(id) {
      const [path, query] = id.split('?')

      if (!path.endsWith('.svg') || query !== 'react') {
        return null
      }

      const svg = await readFile(path, 'utf-8')
      const { attrs, content } = getSvgRoot(svg)

      return `
        import { createElement } from 'react'

        const svgAttrs = ${JSON.stringify(attrs)}
        const svgContent = ${JSON.stringify(content)}

        function escapeHtml(value) {
          return String(value)
            .replaceAll('&', '&amp;')
            .replaceAll('<', '&lt;')
            .replaceAll('>', '&gt;')
            .replaceAll('"', '&quot;')
            .replaceAll("'", '&#039;')
        }

        export default function SvgComponent({ title, titleId, ...props }) {
          const content = title
            ? '<title' + (titleId ? ' id="' + escapeHtml(titleId) + '"' : '') + '>' + escapeHtml(title) + '</title>' + svgContent
            : svgContent

          return createElement('svg', {
            ...svgAttrs,
            'aria-hidden': title ? undefined : true,
            'aria-labelledby': title && titleId ? titleId : undefined,
            role: title ? 'img' : undefined,
            ...props,
            dangerouslySetInnerHTML: { __html: content },
          })
        }
      `
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    svgReactPlugin(),
    react(),
    babel({ presets: [reactCompilerPreset()] })
  ],
})
