# BuildCycle
 
**An AI-powered platform that identifies reusable construction waste and connects sellers with buyers.**
 
Built for **CMREC Sustainathon 2026**.
 
---
 
## The problem
 
Builders, demolition crews and renovators are often left with leftover materials. Reusable bricks, wood and metal end up in landfill instead of new projects, because there is no easy way to identify, value and sell used materials nearby.
 
## Our solution
 
A seller uploads a photo of the material. BuildCycle identifies the category, assesses its condition, suggests reuse ideas and estimates a price range. The seller adds quantity, price and location, and the listing goes live for nearby buyers.
 
## How it works
 
1. Seller uploads an image of construction waste
2. AI identifies the material category
3. System suggests reuse possibilities
4. Seller adds quantity, price and location
5. Listing appears in the marketplace
6. Buyers search and contact sellers
 
A **reuse matching score** ranks listings for each buyer search.
 
## Materials supported
 
| Material | Reuse |
|---|---|
| Bricks | Construction, pathways |
| Wood | Furniture, doors, frames |
| Metal | Fabrication, recycling |
| Tiles | Flooring, decoration |
| Concrete | Suitable aggregates, blocks |
| Glass | Windows, partitions |
| Pipes | Plumbing, suitable applications |
| Doors & Windows | Renovation, resale |
| Sanitary Fixtures | Reinstallation, resale |
 
## Features
 
- **AI Scanner:** upload a photo, get category, condition, reuse ideas, price range and eco impact
- **Condition assessment:** reusable, damaged or requires inspection
- **Marketplace:** search, filter by material, condition and area, sort, and paginate
- **Reuse matching score:** ranks listings against what the buyer searches for
- **Nearby discovery:** listings sorted by distance from the buyer's area
- **Eco impact estimator:** estimates waste diverted from disposal
- **Smart alternatives:** compares reused material with buying new
- **Sell materials:** validated listing form
- **Dashboard, bookmarks and profile**
- **UI:** dark/light mode, responsive layout, sticky navbar, hamburger menu, breadcrumbs, toasts, modals, tabs, skeleton loading and a custom 404 page
 
### Edge cases handled
 
| Case | Behaviour |
|---|---|
| Blurry or unrelated image | Flagged as "Requires inspection" instead of guessing |
| Low AI confidence | Falls back to manual category selection |
| Missing listing fields | Quantity, price and location validated before publishing |
| Upload or save failure | Clear error message, no crash, user can retry |
 
## Pages
 
Home · AI Scanner · Marketplace · Sell Materials · Material Details · User Dashboard
 
## Tech stack
 
| Layer | Current prototype | Planned |
|---|---|---|
| Frontend | HTML, CSS, JavaScript | same |
| Backend | none (runs in the browser) | Python + Flask |
| Database | browser localStorage | MongoDB |
| AI model | simple colour and sharpness check (placeholder) | pretrained image classification model |
| Image storage | local preview only | Cloudinary |
 
## Project structure
 
```
buildcycle/
├── index.html    # page structure
├── style.css     # styling
├── script.js     # app logic
├── logo.png      # logo
└── README.md
```
 
## Run locally
 
No installation needed.
 
1. Download or clone the repository
2. Open `index.html` in a browser (or use the VS Code Live Server extension)
 
```bash
git clone https://github.com/<your-username>/<your-repo>.git
cd <your-repo>
```
 
## Current limitations
 
This is a front-end prototype.
 
- Listings, bookmarks and the profile are saved in the browser only and are not shared between users
- The AI detection is a placeholder, not a trained model, so it will misclassify many photos
- Price ranges and eco-impact figures are illustrative estimates
- The profile is a demo: passwords are not stored, and there is no real login
- Marketplace listings are sample data
 
## Roadmap
 
- [x] Website UI
- [x] Material listing system (browser-based)
- [x] Reuse suggestions and estimated pricing
- [x] Search and location filters
- [ ] Flask backend and MongoDB
- [ ] Pretrained image classification model
- [ ] Cloudinary image storage
- [ ] Real login with hashed passwords
- [ ] Real-time listings and seller messaging
- [ ] Testing and deployment
 
## Team
 
**[Team Name]**: [Member 1], [Member 2], [Member 3]
 
## License
 
Add a license of your choice (for example MIT).
 
