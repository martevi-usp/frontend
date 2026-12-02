import { Box } from '@mui/material'
import type { ProviderId } from '../../api/types'
import { MuseumBuilding } from '../museums/MuseumBuilding'

const FACADE_STOPS: readonly { providerId: ProviderId; left: string; top: string }[] = [
  { providerId: 'met', left: '8%', top: '35%' },
  { providerId: 'rijksmuseum', left: '37.5%', top: '2%' },
  { providerId: 'vam', left: '67.5%', top: '35%' },
]

export function MuseumWorldIllustration({ inline }: { inline: boolean }) {
  return (
    <Box
      sx={{
        flex: 1,
        minHeight: 0,
        mt: inline ? 0.5 : 1,
        position: 'relative',
      }}
    >
      <Box
        component="svg"
        viewBox="0 0 560 250"
        preserveAspectRatio="none"
        aria-hidden="true"
        sx={{ position: 'absolute', inset: 0, width: '100%', height: '100%', color: 'text.secondary' }}
      >
        <ellipse cx="280" cy="125" rx="235" ry="104" fill="none" stroke="currentColor" strokeWidth="1.2" opacity=".38" />
        <ellipse cx="280" cy="125" rx="155" ry="104" fill="none" stroke="currentColor" strokeWidth="1" opacity=".28" />
        <ellipse cx="280" cy="125" rx="72" ry="104" fill="none" stroke="currentColor" strokeWidth="1" opacity=".28" />
        <path d="M45 125h470M64 88c122 45 310 45 432 0M64 162c122-45 310-45 432 0" fill="none" stroke="currentColor" strokeWidth="1" opacity=".28" />
      </Box>
      <Box
        component="svg"
        viewBox="0 0 560 250"
        preserveAspectRatio="none"
        aria-hidden="true"
        sx={{ position: 'absolute', inset: 0, width: '100%', height: '100%', color: 'primary.main' }}
      >
        <path d="M105 155C160 65 218 74 280 82S399 102 455 155" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="4 8" strokeLinecap="round" />
        <circle cx="105" cy="155" r="4" fill="currentColor" />
        <circle cx="280" cy="82" r="4" fill="currentColor" />
        <circle cx="455" cy="155" r="4" fill="currentColor" />
      </Box>
      {FACADE_STOPS.map((stop, index) => (
        <Box
          key={stop.providerId}
          sx={{
            position: 'absolute',
            left: stop.left,
            top: stop.top,
            zIndex: 1,
            width: inline ? '22%' : '25%',
            textAlign: 'center',
            color: index === 1 ? 'primary.main' : 'text.primary',
          }}
        >
          <Box
            component={MuseumBuilding}
            providerId={stop.providerId}
            sx={{ display: 'block', width: '100%', height: 'auto', color: 'inherit' }}
          />
        </Box>
      ))}
    </Box>
  )
}
