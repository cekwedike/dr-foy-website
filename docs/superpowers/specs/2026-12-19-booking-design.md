# Booking with Dr. Foy: design

## Goal
Visitors request a meeting on `/book`; his team approves or declines; approved
meetings land in his Google Calendar with a Meet link and an invitation.

## Decisions
- Meeting types: speaking enquiry (30), advisory call (60), media interview (30), partnership call (30).
- Hours: weekdays 10:00 to 17:00 Africa/Lagos, 48 hours notice, 42 days ahead, 15-minute buffers, 30-minute start grid.
- Requests need approval by the team (`NOTIFICATION_RECIPIENTS`). Unanswered requests are released after 5 days.
- Google Calendar is the record; no database. The calendar is behind an adapter (Google now, Outlook possible).
- Logic lives in the separate service (`dr-foy-contact-api`); the website calls it server-side with the shared key.
- Layout: everything on one screen (types, month, times) with a summary bar; details swap in place; request-sent screen with a photo. On phones the types become a sideways row and the summary bar is pinned.

## Flow
1. `/book` loads open times: website `GET /api/booking/availability` → service `GET /api/availability`.
2. Submit: website `POST /api/booking` → service checks the slot, creates a "Pending" event (private booking fields), resolves races (earliest hold wins), emails the team (Approve / Decline links) and the visitor (received).
3. Approve/Decline links open `/book/decision?t=` on the website, which shows the request. Only the button (a POST) acts, so link scanners change nothing.
4. Approve: event gets a Meet link and the visitor as guest (Google sends the invite); visitor gets a confirmation email. Decline: event removed; visitor gets an email with a link back to `/book`.
5. Daily cron releases requests older than 5 days (or whose time passed) and tells the visitor.

## Security
Shared key on every booking call, per-visitor rate limits, honeypot, length limits,
signed links (HMAC, 5-day expiry, single use by state), generic errors, visitor
data stored only in the private calendar event.

## Testing
`npm test` in the service: slot maths, link signing, validation, honeypot, races,
approve, decline, expiry. Browser check of `/book` and `/book/decision` on desktop and mobile.
