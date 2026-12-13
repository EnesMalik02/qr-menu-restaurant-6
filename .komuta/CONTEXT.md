# Project context

The coding assistant keeps this file current so work can continue across days.
Read it before every session; update it after every meaningful change.

## Goal

Not decided yet. Ask the user what they want to build and write it here in one
or two sentences.

Turkish QR-menu website for a restaurant (working name "Sofra", owner can rename). Guests scan a table code and read the menu, story, hours and location.

## Visual direction

Warm and appetising: full-bleed dark photo hero, Fraunces headings with an amber italic line, Inter body, cream paper light theme and dark ember theme, terracotta/saffron accents. Signature detail: a paper table-tent card with a QR glyph and "Masa 07". Home is `frontend/src/app/home-page.tsx`, sample text in `frontend/src/app/content.ts`.

## Decisions

- Started from the Komuta node-react-v1 template. See `AGENTS.md` for the house rules.
- The owner is never asked to find or copy a value from files, `.env`, code, logs
  or settings: a password is set on screen by the owner, or the system handles it
  and tells the owner in the chat. See "The owner never looks up a value" in
  `AGENTS.md`.
- The preview opens on the template's temporary start page
  (`frontend/src/app/start-page/`), in the visitor's language. It is not part of the
  product: the first product screen replaces it and the folder is deleted.

## Done

- Template start page in Turkish and English, with no technical words.
- Template Notes API and its reference UI (`frontend/src/features/notes`, not shown on
  the page): loading, empty, error and filled states end to end.
- Business skeletons (see "Business skeletons" in `AGENTS.md`): business details
  with an admin form, the `/admin` panel whose owner chooses their own password on
  the first visit, a reusable status list, the contact form with its inbox, and draft
  legal pages in Turkish and English filled from the business details.

## Done (first version, home page)

- One-page site: hero, menu (#menu, sticky category bar, SVG dish pictures in `app/sections/dish-art.tsx`, `DishPicture` shows a photo when a dish has one), story (#hikaye), hours and location (#bilgi, door sign with today's hours). Sections are in `frontend/src/app/sections/`, sample data in `content.ts`.
- Sample opening hours are placeholders; address, map link, phone and Instagram are empty and hide their rows. The story photo search was rate-limited, so the story uses drawn dishes.

## Next

- Admin panel (when the owner asks): dishes/categories/prices/photos, story text, opening hours, business settings, all saving to the backend; menu must read saved data.
- Table QR code page/image in admin (P2); allergen notes (P3).
- The old start-page folder is unused and can be deleted.
- Agree the goal with the user, put the product's name in `frontend/src/app/site.ts`
  and write the design brief.
- Replace the start page with the first product screen.
- Set `locale` and `takesOrders` in `frontend/src/app/site.ts` and adapt the neutral
  sample messages in `backend/src/db/sample-data.ts` to this product. Business details
  stay empty until the owner enters them in the admin panel; never invent them.
