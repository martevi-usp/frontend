import { Box, Container, Typography } from '@mui/material'
import { Link as RouterLink } from 'react-router-dom'
import { HomeLink } from '../components/HomeLink'
import { getMuseum } from '../components/museums/catalog'
import { MUSEUM_DIRECTORY } from '../components/museums/directory'

export default function MuseumDirectoryPage() {
  return (
    <Box component="main" sx={{ minHeight: '100vh', pb: { xs: 6, md: 10 } }}>
      <Container maxWidth={false} sx={{ px: { xs: 2, sm: 4, lg: 6 } }}>
        <Box
          component="header"
          sx={{
            minHeight: 72,
            display: 'flex',
            alignItems: 'center',
            gap: 2,
            borderBottom: '1px solid',
            borderColor: 'divider',
          }}
        >
          <HomeLink />
          <Typography variant="overline">museus em perspectiva</Typography>
        </Box>

        <Box sx={{ py: { xs: 6, md: 10 }, maxWidth: 850 }}>
          <Typography variant="overline" sx={{ color: 'primary.main' }}>
            Uma viagem por museus e culturas
          </Typography>
          <Typography variant="h1" sx={{ mt: 2, fontSize: 'clamp(42px, 8vw, 96px)', lineHeight: 0.98 }}>
            Museus para conhecer além das fronteiras.
          </Typography>
          <Typography variant="body1" sx={{ mt: 3, maxWidth: '62ch', fontSize: { xs: 16, sm: 18 }, lineHeight: 1.65 }}>
            De coleções que atravessam séculos a espaços dedicados à arte contemporânea, descubra histórias, obras e lugares
            que valem a visita. Escolha um museu e continue explorando online.
          </Typography>
        </Box>

        <Typography variant="overline" component="p" sx={{ mb: 2, color: 'text.secondary' }}>
          {MUSEUM_DIRECTORY.length} museus para descobrir
        </Typography>

        <Box
          component="section"
          aria-label="Museus em destaque"
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, minmax(0, 1fr))', lg: 'repeat(3, minmax(0, 1fr))' },
            borderTop: '1px solid',
            borderLeft: { xs: 0, sm: '1px solid' },
            borderColor: 'divider',
          }}
        >
          {MUSEUM_DIRECTORY.map((museum, index) => {
            const provider = museum.providerId ? getMuseum(museum.providerId) : undefined
            const available = !!provider?.enabled

            return (
              <Box
                component="article"
                key={museum.id}
                sx={{
                  minHeight: { xs: 280, sm: 320 },
                  p: { xs: 2.5, sm: 3 },
                  display: 'flex',
                  flexDirection: 'column',
                  borderBottom: '1px solid',
                  borderRight: { xs: 0, sm: '1px solid' },
                  borderColor: 'divider',
                }}
              >
                <Typography variant="overline" sx={{ color: 'text.secondary' }}>
                  {String(index + 1).padStart(2, '0')}
                </Typography>
                <Typography
                  component="h2"
                  variant="h4"
                  sx={{ mt: 3, color: 'primary.main', fontSize: 'clamp(22px, 2.3vw, 30px)' }}
                >
                  {museum.name}
                </Typography>
                <Box sx={{ mt: 1.5, display: 'grid', gap: 1.25 }}>
                  <Box>
                    <Typography variant="overline" sx={{ color: 'text.secondary' }}>
                      O que você vai encontrar
                    </Typography>
                    <Typography variant="body2" sx={{ lineHeight: 1.55 }}>
                      {museum.collectionHighlights}
                    </Typography>
                  </Box>
                  <Box>
                    <Typography variant="overline" sx={{ color: 'text.secondary' }}>
                      Endereço de visita
                    </Typography>
                    <Typography variant="body2" sx={{ lineHeight: 1.55 }}>
                      {museum.visitorAddress}
                    </Typography>
                  </Box>
                </Box>
                <Box sx={{ mt: 'auto', pt: 2, display: 'flex', flexWrap: 'wrap', gap: 2 }}>
                  {available && (
                    <Box
                      component={RouterLink}
                      to={`/museu/${museum.providerId}`}
                      sx={{ color: 'text.primary', fontStyle: 'italic', textDecoration: 'none', '&:hover': { textDecoration: 'underline' } }}
                    >
                      Explorar acervo →
                    </Box>
                  )}
                  <Box
                    component="a"
                    href={museum.virtualTourUrl}
                    target="_blank"
                    rel="noreferrer"
                    sx={{ color: 'text.primary', fontStyle: 'italic', textDecoration: 'none', '&:hover': { textDecoration: 'underline' } }}
                  >
                    Visitar online ↗
                  </Box>
                </Box>
              </Box>
            )
          })}
        </Box>
      </Container>
    </Box>
  )
}

