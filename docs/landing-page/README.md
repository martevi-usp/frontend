# Landing page implementation dossier

This directory documents only the landing-page work introduced at `/`. It is
intended as source material for the broader course reports and deliberately
does not make claims about practices, patterns, or tests in the rest of the
project.

- [Programming and OOP practices](programming-practices.md)
- [Design-pattern catalog and decision record](design-patterns.md)
- [Software test report](software-tests.md)
- [OOP concepts](oop-concepts.md)

## Implementation map

| Responsibility | Source |
|---|---|
| Landing route and route composition | `src/App.tsx` (`AppRoutes`) |
| Main landing-page view | `src/pages/HomePage.tsx` (`HomePage`) |
| Static museum directory | `src/pages/MuseumDirectoryPage.tsx` (`MuseumDirectoryPage`) |
| Museum directory data and metadata | `src/components/museums/directory.ts` |
| Editorial model | `src/landing/content.ts` |
| Interaction controller | `src/landing/controller.ts` (`reduceLandingState`) |
| Interactive destination view | `src/components/landing/DestinationShowcase.tsx` |
| Hero museum carousel | `src/components/landing/LandingMuseumCarousel.tsx` |
| Unit tests | `tests/unit/landingController.test.ts` |
| Integration tests | `tests/integration/landingRoutes.test.tsx` |

## Museum directory

The directory contains exactly the 30 museums from the linked virtual-museum
list. Each entry has a concise collection highlight, a visitor address, an
official metadata source recorded with the data, and a required online-visit
link. The visitor address includes the city, avoiding a separate duplicate
location label; the virtual-only museum is identified as having no physical
visitor address and notes its location. The page uses this static data rather
than calling museum APIs; entries that also have an enabled Martevi provider
link to its existing gallery. On the homepage, the museum preview pairs a
globe and dotted route with facade drawings to suggest discoveries across
borders.

