# BuildCycle
 
**A platform that identifies reusable construction waste and connects sellers with buyers.**
 
Built for CMREC Sustainathon 2026.
 
> **Status: front-end prototype.** Everything runs in the browser. The "AI" scanner is a placeholder heuristic, not a trained model, and all listings and accounts are stored only on your device.
 
## Problem
 
Builders, demolition crews and renovators are left with leftover materials. Reusable bricks, wood and metal end up in landfill because there is no easy way to identify, value and sell them nearby.
 
## How it works
 
1. Seller uploads a photo of construction waste
2. The scanner suggests a material category, condition, reuse ideas, a price range and the waste diverted
3. Seller adds quantity, price and location
4. Listing goes live and buyers search and contact sellers
 
## Features
 
### AI Scanner (placeholder)
- Upload a JPG or PNG by choosing a file or dragging it onto the page (images only, up to 5 MB)
- Suggests a material **category**, **condition** (Reusable or Requires inspection), **reuse ideas**, an illustrative **price range** and an **eco impact** estimate (kg of waste diverted) for the quantity you enter
- **Blurry photos** are flagged as "Requires inspection"
- **Low confidence** results show a **manual category fallback** so the seller can choose the material
- "List this material" carries the result and a thumbnail into the sell form
 
### Marketplace
- Search, filter by material and condition, and sort by best match, lowest price or nearest
- **Reuse matching score** per listing, based on how well it matches your search, how close it is and its condition
- **Nearby discovery:** distance from your chosen area (Gachibowli, Kukatpally, Madhapur, Secunderabad, Uppal or LB Nagar), remembered between visits
- Pagination, loading skeletons and a helpful empty state
- **Listing details** with tabs (Overview, Reuse ideas, Eco and savings), image zoom, a **smart alternative to buying new**, bookmarking, copy details and a contact-seller request
 
### Selling and dashboard
- **Sell form** with validation and clear messages. Drafts are autosaved and restored.
- **Dashboard:** active listings, waste diverted, listed value (with animated counters), a bar chart of waste available by material, your listings with **Remove and Undo** (Ctrl+Z), and recently viewed listings
- **Saved** page for bookmarked listings
- **Account:** create a demo profile (name, email, password of at least 8 characters). Your first name shows in the header and you can sign out.
 
### Personalisation and tools
- **Dark and light mode** (follows your system until you choose)
- **Preferences:** text size, compact layout, reading mode, focus mode, accent colour, reduced motion and **language** (English, Hindi, Telugu and Urdu with right-to-left layout; today the language setting translates the navigation labels only)
- **Export** listings as CSV or JSON, and **import** a JSON file (invalid rows are skipped)
- **Read aloud** for the current page
- **Voice search** and voice commands such as "go to dashboard", plus search suggestions from your history
- **Command palette** (Ctrl+K or Cmd+K), a quick-actions button and a right-click menu
- **Keyboard shortcuts** and **swipe navigation** on touch screens (see below)
 
### Polish and accessibility
- Responsive layout with a mobile menu, a loading splash, scroll-progress bar, back-to-top button and breadcrumbs
- Skip link, keyboard-friendly cards, visible focus outlines, reduced-motion support and page titles for each view
- Offline banner, a "page not found" view, and a notice when listings change in another open tab
- Edge cases handled: non-image files, files over 5 MB, unreadable images, blurry photos, low-confidence detection, empty form fields, and browser storage failures
 
### Keyboard shortcuts
 
| Keys | Action |
|---|---|
| `Ctrl/Cmd + K` | Command palette |
| `g` then `h`, `s`, `m`, `l`, `v`, `d` | Home, Scanner, Marketplace, Sell, Saved, Dashboard |
| `/` | Search the marketplace |
| `?` | Show shortcut help |
| `Ctrl/Cmd + Z` | Undo removing a listing |
| `Esc` | Close panels and exit focus mode |
 
## Materials
 
Bricks, wood, metal, tiles, concrete, glass, pipes, doors and windows, sanitary fixtures.
 
## Tech stack
 
| | Current | Planned |
|---|---|---|
| Front end | HTML, CSS (`style.css`), vanilla JavaScript (`script.js`), no framework | |
| AI | Placeholder: filename keywords, average photo colour and a sharpness check | Pretrained image model |
| Back end | None | Python Flask |
| Database | Browser `localStorage` | MongoDB |
| Images | Small thumbnails stored in the browser | Cloudinary |
| Accounts | Demo profile only, no password stored | Real login |
 
## Run locally
 
```bash
git clone https://github.com/<your-username>/<your-repo>.git
```
 
Then open `index.html` in a browser. There is no build step.
 
## Limitations
 
- **The scanner is not real AI.** It guesses from the filename, the average colour and sharpness of the photo, so results can be wrong. Treat them as suggestions and use the manual category fallback.
- Listings, bookmarks and your profile are saved **only in your browser**. Clearing site data erases them, and other people cannot see your listings.
- The seven listings in the marketplace are **samples**. Prices, reuse scores and the kg-of-waste figures are **illustrative estimates**. The "saves about half the cost of new material" figure assumes new material costs twice as much.
- **Contact seller does not send anything yet.** It only records a request on your device.
- The account page is a demo. The password is not saved or checked.
- Locations are limited to six Hyderabad areas, and distances are straight-line estimates.
- Voice input and read aloud depend on browser support.
- Backend, real AI model and real login are next.
 
## Roadmap
 
- [x] **Prototype:** scanner placeholder, marketplace, sell flow, dashboard, bookmarks, themes and accessibility tools
- [ ] **Backend:** Flask API, MongoDB and image storage so listings are shared between users
- [ ] **Real AI:** a pretrained image model with confidence scores
- [ ] **Accounts and messaging:** real login and buyer-seller chat
- [ ] **Wider reach:** more cities and full translations
 
## Team
 
[Team Name]: [Member 1], [Member 2], [Member 3]
 
