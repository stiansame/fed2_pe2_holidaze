# 🏡 Holidaze

Accommodation booking frontend for the Noroff FED2 Project Exam, built with the existing Noroff Holidaze API.

Browse and search accommodation, check availability and manage bookings. Venue managers can create listings and view an overview of their own venues and bookings.

For _Portfolio 2_ the project was improved based on the examiner's feedback, and the venue cards, booking card and calendar got a visual upgrade on top. The graded version is kept as it was, so both can be compared.

| Before | After |
| --- | --- |
| ![Venue list on the graded site](readme/before-venues.jpg) | ![Venue list on the improved site](readme/after-venues.jpg) |

| Version | Live site | Code |
| --- | --- | --- |
| Improved (`main`) | [holidaze-v2-stiansame](https://holidaze-v2-stiansame.netlify.app/) | [main](https://github.com/stiansame/fed2_pe2_holidaze) |
| Graded (`innlevert`) | [holidaze-fed2-pe2-stiansame](https://holidaze-fed2-pe2-stiansame.netlify.app/) | [innlevert](https://github.com/stiansame/fed2_pe2_holidaze/tree/innlevert) |

[All changes since grading](https://github.com/stiansame/fed2_pe2_holidaze/compare/innlevert...main)

## 🛠️ Stack

[![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev/)
[![JavaScript](https://img.shields.io/badge/JavaScript-323330?style=for-the-badge&logo=javascript&logoColor=F7DF1E)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![React Router](https://img.shields.io/badge/React_Router-CA4245?style=for-the-badge&logo=reactrouter&logoColor=white)](https://reactrouter.com/)
[![TanStack Query](https://img.shields.io/badge/TanStack_Query-18181B?style=for-the-badge)](https://tanstack.com/query/latest)
[![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-0F172A?style=for-the-badge&logo=tailwindcss&logoColor=38BDF8)](https://tailwindcss.com/)
[![Leaflet](https://img.shields.io/badge/Leaflet-199900?style=for-the-badge&logo=leaflet&logoColor=white)](https://leafletjs.com/)
[![DOMPurify](https://img.shields.io/badge/DOMPurify-0047AB?style=for-the-badge)](https://github.com/cure53/DOMPurify)
[![Zod](https://img.shields.io/badge/Zod-3E67B1?style=for-the-badge&logo=zod&logoColor=white)](https://zod.dev/packages/mini)
[![Netlify](https://img.shields.io/badge/Netlify-0F172A?style=for-the-badge&logo=netlify&logoColor=00C7B7)](https://www.netlify.com/)

TanStack Query handles API reads and caches complete venue lists for two minutes.

Leaflet provides interactive maps, and DOMPurify sanitises HTML descriptions. Hosted on Netlify.

Zod Mini validates venue and profile forms, with messages beside each invalid field.

## 🚀 Run locally

Requires Node.js 24.12 or newer within version 24, and npm.

```sh
git clone https://github.com/stiansame/fed2_pe2_holidaze.git
cd fed2_pe2_holidaze
npm ci
cp .env.example .env.local
```

Set your Noroff API key in `.env.local` before testing account features, then start Vite:

```sh
npm run dev
```

Open the local URL printed by Vite.

## 🔑 Environment variables

Public venue requests require no credentials. For authenticated requests, set `VITE_NOROFF_API_KEY` in `.env.local` to your [Noroff API key](https://docs.noroff.dev/docs/v2/auth/api-key) and restart Vite.

`.env.local` is ignored by Git. Vite includes this key in the browser bundle; it is not a server secret. Never store passwords or access tokens in environment files.

## 📋 Commands

| Command            | Purpose                                                       |
| ------------------ | ------------------------------------------------------------- |
| `npm run dev`      | Start the development server                                  |
| `npm run build`    | Build the application into `dist/`                            |
| `npm run preview`  | Preview the production build locally                          |
| `npm run lint`     | Check JavaScript and React code                               |
| `npm test`         | Run booking date, availability and price tests with Vitest    |
| `npm run test:e2e` | Run Playwright navigation checks at desktop and mobile widths |

## 🧪 Automated tests

The test setup is kept basic for this delivery, containing one unit-test file and one e2e-test file.

- `tests/unit/availability.test.js` uses [Vitest](https://vitest.dev/guide/) for booking dates, prices, overlap and guest-count validation.
- `tests/e2e/navigation.spec.js` uses [Playwright](https://playwright.dev/docs/intro) for the 404 page and signed-out account access at desktop and mobile widths.

Configuration stays in `tests/`.
You are encourged to add more tests yourself.

After `npm ci`, install the test browser once:

```sh
npx playwright install chromium --only-shell
```

Run the checks:

```sh
npm test
npm run test:e2e
```

Playwright starts and stops its own Vite server on port 4174; keep that port free. These checks need no real credentials and create no API records. Generated results are ignored by Git. It covers a small regression baseline; use the manual checks below for complete booking/manager flows, themes and accessibility.

## ✅ Verify locally

Run `npm run lint` and `npm run build`, then `npm run preview`. Open the printed preview URL to check the production build. Stop the server with `Ctrl+C`.

Check desktop and mobile widths in both standard and Sunny Mode:

1. Open Home and Explore. Search using at least three characters, including a location or host name. Combine dates, guests, amenities and sorting; reset filters and load more results.
2. Open a venue. Browse photos, expand its description and check its map when available. Select valid dates and guests; verify the total and that booked/past nights cannot be reserved.
3. Register with an `@stud.noroff.no` address, or log in with your own account. Check invalid form input, page refresh, account navigation and logout.
4. Reserve a test stay and check its confirmation, My stays entry and account statistics. Change a future stay and cancel it after checking the confirmation prompt.
5. On a customer account, enable venue-manager access. Create a test venue, edit its fields/photos/amenities/location and check My venues. Verify venue bookings and guest profiles where booking data is available, then delete only your test venue.
6. Use Tab, Shift+Tab, Enter and Escape to check navigation, menus, forms and dialogs. Check visible focus, 200%/400% browser zoom and reduced motion.
7. Open an unknown route and a missing venue ID. Temporarily go offline in browser developer tools to check loading errors and retry after reconnecting. Refresh a nested route on the deployed site to verify routing.

These manual steps use the live Noroff API: reservations and venue changes are real. Use your own test data and remove it afterwards. Verification combines the automated tests, lint, build and the manual checks above.

## 🌐 Deployment

Netlify builds from `main`. The graded site builds from the `innlevert-live` branch, which points to the graded commit (tag `innlevert`). The root `netlify.toml` sets Node.js 24, runs lint and build, publishes `dist/` and handles direct links to React routes.

Set `VITE_NOROFF_API_KEY` in Netlify with the Builds scope and redeploy after changing it.

## ✨ Features

### Mandatory specifications

**User stories**

- [x] Browse a list of venues.
- [x] Search for a specific venue.
- [x] Open a venue's detail page by its ID.
- [x] View a venue calendar showing available dates.
- [x] Register as a customer with an `@stud.noroff.no` email address.
- [x] Create a venue booking as a registered customer.
- [x] View upcoming bookings as a registered customer.
- [x] Register as a venue manager with an `@stud.noroff.no` email address.
- [x] Create a venue as a registered venue manager.
- [x] Update a venue owned by the signed-in manager.
- [x] Delete a venue owned by the signed-in manager.
- [x] View bookings for venues owned by the signed-in manager.
- [x] Log in as a registered user.
- [x] Update the signed-in user's avatar.
- [x] Log out.

**Technical requirements**

- [x] Build the frontend against the existing Noroff Holidaze API.
- [x] Use an approved JavaScript framework: React 19.
- [x] Use an approved CSS framework: Tailwind CSS 4.
- [x] Deploy to an approved static host: Netlify.
- [x] Use an approved design application: Figma.
- [x] Use an approved planning application: GitHub Projects.

**Documentation and delivery**

- [x] Provide a project timeline/Gantt chart link.
- [x] Provide a design prototype link through Design overview.
- [x] Provide a style guide link through Design overview.
- [x] Provide a kanban project board link.
- [x] Provide the repository link.
- [x] Provide the hosted application link.
- [x] Document local setup, startup and instructions for testers in README.
- [x] Merge all final changes into the default branch before submission.
- [x] Submit the required links in Moodle using the delivery template.

### The Bells & Whistles

✦ **My account overview:** a combined profile and statistics overview, with additional venue and booking summaries for managers.  
✦ **Guest and host profiles:** signed-in users can view other profiles, aggregate stay statistics and a host's listed venues.  
✦ **Booking changes and cancellation:** customers can review changes to future stays or cancel them after confirmation.  
✦ **Combined filters and sorting:** narrow results by dates, guest capacity and amenities, then sort by name, price or newest listings.  
✦ **Live search:** debounced search includes venue descriptions, locations and host names, with selections preserved in the URL.  
✦ **Sunny Mode:** switch to a warmer colour palette and typography, with the preference saved between visits when browser storage is available.  
✦ **Interactive maps:** view venue locations and select coordinates on a map when creating or editing a venue.  
✦ **Photo galleries:** swipe through venue images and open a larger gallery with arrows, keyboard navigation and swipe support.  
✦ **Profile customisation:** edit the profile bio and banner as well as the required avatar.  
✦ **Become a host later:** existing customer accounts can enable venue-manager access without registering again.  
✦ **Function documentation:** all project functions are described in the [Function reference](documentation/Function%20reference.md), including how they relate to one another. Named functions also have English JSDoc in the source code; small inline callbacks are covered by their owning function.

## 📝 Feedback and improvements

The examiner's feedback asked for one shared toast for success messages and a clearer calendar legend. Both are fixed, and the venue cards, booking card and calendar also got a visual upgrade, and the site loads faster. Each row has the feedback or reason, what I did and a link to the commit.

| Improvement | Feedback or reason | What I did | Commit |
| --- | --- | --- | --- |
| **1.** One shared toast | <sub>"Consider one shared toast component for success messages."</sub> | <sub>One toast is shared by the whole app and used after login, register, booking, editing a booking, creating, editing and deleting a venue and updating the profile. It stays across page changes, pauses while hovered or focused, closes after five seconds and has a close button. Screen readers hear it through a `role="status"` region.</sub> | [da1ee52](https://github.com/stiansame/fed2_pe2_holidaze/commit/da1ee52) |
| **2.** Calendar legend with coloured boxes | <sub>"The legend that explains the calendar is hard to read and not UX friendly, rather use coloured boxes."</sub> | <sub>The line of text that named the colours is replaced by a legend with a small date box for each state: available, selected, booked, past and, while picking a check-out date, not available for this stay. The boxes use the same styles as the calendar cells, so the two always match.</sub> | [7c4feb4](https://github.com/stiansame/fed2_pe2_holidaze/commit/7c4feb4) |
| **3.** Calendar with one connected stay and striped booked nights | <sub>_Not from the feedback._ The selected nights were separate boxes, and booked nights were only told apart by colour.</sub> | <sub>The selected stay is drawn as one connected band, with the first and last night filled. Booked nights are striped and struck through as well as red, so they do not rely on colour alone. Past nights and nights that would cross a booking share one muted look, with no strike-through and no background.</sub> | [315a003](https://github.com/stiansame/fed2_pe2_holidaze/commit/315a003) |
| **4.** Booking card that stands out | <sub>_Not from the feedback._ The booking card on the venue page looked like the rest of the page.</sub> | <sub>On desktop the price header has a blue gradient, the card a soft deep shadow, and the header shows the rating, how many guests fit and the city. A line under it says the booking can be changed or cancelled any time before check-in.</sub> | [f50f1fd](https://github.com/stiansame/fed2_pe2_holidaze/commit/f50f1fd) |
| **5.** Venue cards: price pill, photo zoom and a clearer lift | <sub>_Not from the feedback._ The price was a line of text under the title, and the hover effect was hard to notice.</sub> | <sub>The price per night is a pill in the lower left corner of the photo. On hover or focus the photo zooms to 110 % inside its frame and the card lifts 6 px with a deeper shadow. Both effects are off for users who prefer reduced motion.</sub> | [cd0299f](https://github.com/stiansame/fed2_pe2_holidaze/commit/cd0299f) |
| **6.** Faster loading and better SEO | <sub>_Not from the feedback._ My own Lighthouse run showed slow loading of the largest photo, layout shifts while lists loaded and a missing `robots.txt`.</sub> | <sub>Added `robots.txt`. The first venue photos load first and every photo is requested at the size it is shown. Fonts are served from the site itself instead of Google Fonts. The main area keeps a stable height so the footer does not jump, pages load as separate files the first time they are opened, and built files are cached for a year. A past date in the calendar was too faint and failed the contrast check, so it no longer fades.</sub> | [2859fe6](https://github.com/stiansame/fed2_pe2_holidaze/commit/2859fe6) |

## 📊 Measurements

Lighthouse (mobile, median of 3 runs) and WAVE, on the graded site and on the improved site. P = performance, A = accessibility, BP = best practices. Both were measured logged out on 14 December 2026. Each tool used the same venue on both sites, but Lighthouse and WAVE used two different venues.

| Page | Before: P / A / BP / SEO | Before: WAVE errors | After: P / A / BP / SEO | After: WAVE errors |
| --- | --- | --- | --- | --- |
| Home | 76 / 100 / 100 / 92 | 0 | 85 / 100 / 100 / 100 | 0 |
| Venues | 61 / 100 / 100 / 92 | 0 | 83 / 100 / 100 / 100 | 0 |
| Venue | 76 / 100 / 100 / 92 | 0 | 90 / 100 / 100 / 100 | 0 |

Performance went up on every page and SEO from 92 to 100 after improvement 6. Before improvement 6, WAVE found one contrast error on the venue page, a faded past date in the calendar. It is fixed, so WAVE finds no errors on any page.

## 🎨 Design and resources

- [Design overview](https://www.figma.com/design/LptrPARgLhqR37Q3oRYJDw/Holidaze-Design-overview)
- [Prototype desktop](https://www.figma.com/proto/LptrPARgLhqR37Q3oRYJDw/Holidaze-%E2%80%94-Design-overview?node-id=4-30&p=f&t=MfHbSGGUrepg5QFI-0&scaling=min-zoom&content-scaling=fixed&page-id=2%3A63&starting-point-node-id=4%3A30&show-proto-sidebar=1)
- [Prototype mobile](https://www.figma.com/proto/LptrPARgLhqR37Q3oRYJDw/Holidaze-%E2%80%94-Design-overview?node-id=4-1747&p=f&t=MfHbSGGUrepg5QFI-0&scaling=min-zoom&content-scaling=fixed&page-id=2%3A64&starting-point-node-id=4%3A1747&show-proto-sidebar=1)
- [Sitemap and user flows](https://www.figma.com/board/fbrkKssEjAdOFtDyUkCZSK/Holidaze)
- [Noroff Holidaze API](https://docs.noroff.dev/docs/v2/holidaze/venues)

Design overview includes the style guide, components, desktop/mobile pages and prototype flows. Open Present in Figma to explore the prototype. Both Figma files allow anyone with the link to view; the application includes later refinements beyond the original design.

## 📚 Documentation

- [Sources](documentation/Sources.md)
- [Notes on AI](documentation/Notes%20on%20AI.md)
- [Function reference](documentation/Function%20reference.md)
- [Function flows](https://www.figma.com/board/oRUWlnFvy8FNYdzgyKaSTk)
- [Reflections](documentation/Reflections.md)

[![Architecture diagram](https://gitdiagram.com/diagram-badge.svg)](https://gitdiagram.com/stiansame/fed2_pe2_holidaze?utm_source=readme&utm_medium=badge)

## 📅 Project planning

[GitHub Project](https://github.com/users/stiansame/projects/6)

| View                                                               | Purpose                          |
| ------------------------------------------------------------------ | -------------------------------- |
| [Task List](https://github.com/users/stiansame/projects/6/views/1) | Tasks, priorities and milestones |
| [KanBan](https://github.com/users/stiansame/projects/6/views/2)    | Task status                      |
| [Timeline](https://github.com/users/stiansame/projects/6/views/3)  | Schedule and dates               |
