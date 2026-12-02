import { ThemeProvider } from '@mui/material/styles'
import { renderToStaticMarkup } from 'react-dom/server'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import { AppRoutes } from '../../src/App'
import { DestinationShowcase } from '../../src/components/landing/DestinationShowcase'
import { MUSEUMS } from '../../src/components/museums/catalog'
import { MUSEUM_DIRECTORY } from '../../src/components/museums/directory'
import { LANDING_DESTINATIONS } from '../../src/landing/content'
import { theme } from '../../src/theme'

function renderRoute(path: string) {
  return renderToStaticMarkup(
    <ThemeProvider theme={theme}>
      <MemoryRouter initialEntries={[path]}>
        <AppRoutes />
      </MemoryRouter>
    </ThemeProvider>,
  )
}

/** How React's server renderer escapes text in markup (`'` becomes `&#x27;`). */
function escapedText(text: string) {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#x27;')
}

describe('landing routes', () => {
  it('renders the complete landing narrative at the root route', () => {
    const html = renderRoute('/')

    expect(html).toContain('martevi:')
    expect(html).toMatch(/<em[^>]*>Democratizando<\/em>.*<span[^>]*>o acesso à cultura<\/span>/)
    expect(html).not.toContain('A arte não deveria conhecer barreiras sociais, econômicas ou geográficas.')
    expect(html).toContain('O acesso à cultura não deve conhecer barreiras')
    expect(html).toContain('Sua experiência começa aqui.')
    expect(html).toMatch(/<span[^>]*>com traduções para o português realizadas por redes neurais\.<\/span>/)
    expect(html).not.toContain('Passe o cursor ou navegue pelo teclado')
    expect(html).not.toContain('Explorar os museus')
    expect(html).not.toContain('Montar uma obra')
    expect(html).not.toContain('museus abertos para olhar devagar')
  })

  it('renders the first museum from the atrium catalog and carousel controls', () => {
    const html = renderRoute('/')

    expect(html).toContain('um átrio · sete acervos')
    expect(html).toMatch(new RegExp(`<figcaption[^>]*>${MUSEUMS[0].name}</figcaption>`))
    expect(html).toContain('aria-label="Museu anterior"')
    expect(html).toContain('aria-label="Próximo museu"')
    expect(html).not.toContain('Pausar rotação')
  })

  it('integrates the three requested destinations with the router', () => {
    const html = renderRoute('/')

    expect(html).toContain('href="/atrio"')
    expect(html).toContain('href="/quebra-cabeca"')
    expect(html).toContain('href="/museus"')
  })

  it('labels the museums preview when that destination is selected', () => {
    // On desktop only the active destination's preview renders, and the atrium
    // is active on first load, so this renders the showcase with museums active.
    const html = renderToStaticMarkup(
      <ThemeProvider theme={theme}>
        <MemoryRouter>
          <DestinationShowcase destinations={LANDING_DESTINATIONS} activeId="museums" onSelect={() => {}} />
        </MemoryRouter>
      </ThemeProvider>,
    )

    expect(html).toContain('aria-label="Prévia de museus de diferentes lugares do mundo."')
  })

  it('renders a public museum link on museum detail pages', () => {
    const html = renderRoute('/museu/met')

    expect(html).toContain(`href="${MUSEUMS[0].publicUrl}"`)
    expect(html).toContain('visitar página pública')
  })

  it('renders the museum directory with online visits and available galleries', () => {
    const html = renderRoute('/museus')

    expect(html).toContain(`${MUSEUM_DIRECTORY.length} museus para descobrir`)
    expect(MUSEUM_DIRECTORY).toHaveLength(30)
    expect(html).toContain('O que você vai encontrar')
    expect(html).toContain('Endereço de visita')
    expect(html).toContain('Visitar online ↗')
    expect(html).not.toContain('APIs externas')
    for (const museum of MUSEUM_DIRECTORY) {
      expect(html).toContain(escapedText(museum.name))
    }
    for (const museum of MUSEUMS) {
      const appearsInDirectory = MUSEUM_DIRECTORY.some((entry) => entry.providerId === museum.id)
      expect(html.includes(`href="/museu/${museum.id}"`)).toBe(museum.enabled && appearsInDirectory)
    }
    for (const museum of MUSEUM_DIRECTORY) {
      expect(museum.collectionHighlights.trim()).not.toBe('')
      expect(museum.visitorAddress.trim()).not.toBe('')
      expect(html).toContain(escapedText(museum.collectionHighlights))
      expect(html).toContain(escapedText(museum.visitorAddress))
    }
  })

  it.each(['/atrio', '/quebra-cabeca', '/museus'])('links directly to the home page from %s', (path) => {
    expect(renderRoute(path)).toMatch(
      /<a (?=[^>]*href="\/")(?=[^>]*aria-label="Voltar à página inicial")[^>]*>(?:(?!<\/a>).)*Voltar<\/a>/,
    )
  })
})
