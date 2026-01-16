import DOMPurify from 'dompurify'

export function sanitizeHTML(dirtyHTML: string): string {
  const clean = DOMPurify.sanitize(dirtyHTML, {
    USE_PROFILES: {
      html: true, // allow full HTML (p, ol, table, etc)
    },

    FORBID_TAGS: [
      'script',
      'iframe',
      'object',
      'embed',
      'link',
      'meta',
      'base',
      'form',
      'input',
      'button',
      'style',
    ],

    FORBID_ATTR: [
      // event handlers
      'onerror',
      'onload',
      'onclick',
      'onmouseover',
      'onmouseenter',
      'onmouseleave',
      'onfocus',
      'onblur',
      'onkeydown',
      'onkeyup',
      'onkeypress',
      'onsubmit',
      'onchange',

      // legacy / svg attack surface
      'xmlns',
      'xlink:href',
    ],

    SANITIZE_DOM: true,
    KEEP_CONTENT: false,
    ALLOW_ARIA_ATTR: true,
    ALLOW_DATA_ATTR: false, // prevent data-xss payloads
  })

  if (typeof window === 'undefined') return clean

  const parser = new DOMParser()
  const doc = parser.parseFromString(clean, 'text/html')

  // Secure all <a> tags
  doc.querySelectorAll('a').forEach((a) => {
    const href = a.getAttribute('href') || ''

    // Block javascript:, data:, vbscript:
    if (/^(javascript|data|vbscript):/i.test(href)) {
      a.removeAttribute('href')
    }

    a.setAttribute('rel', 'noopener noreferrer')
    a.setAttribute('target', '_blank')
  })

  // Secure all <img> tags
  doc.querySelectorAll('img').forEach((img) => {
    const src = img.getAttribute('src') || ''

    // Only allow http(s) or relative
    if (!/^(https?:|\/)/i.test(src)) {
      img.remove()
      return
    }

    img.removeAttribute('onerror')
    img.removeAttribute('onload')
    img.setAttribute('loading', 'lazy')
  })

  doc.querySelectorAll('ol').forEach((ol) => {
    ol.setAttribute('style', 'list-style-type: decimal; padding-left: 1.5rem; margin: 0.75rem 0;')
  })

  doc.querySelectorAll('ul').forEach((ul) => {
    ul.setAttribute('style', 'list-style-type: disc; padding-left: 1.5rem; margin: 0.75rem 0;')
  })

  doc.querySelectorAll('li').forEach((li) => {
    li.setAttribute('style', 'display: list-item; margin: 0.25rem 0;')
  })

  doc.querySelectorAll('p').forEach((p) => {
    p.setAttribute('style', 'margin: 0.5rem 0; line-height: 1.6;')
  })

  return doc.body.innerHTML
}
