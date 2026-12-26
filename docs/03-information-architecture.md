# Stage 3 — Information architecture

## Sitemap (prototype routes in brackets)

### Public experience (primary nav: Discover · Clips · Topics · Explore Jesus · Search · EN/DE · My Journey)
- Home: story discovery [`#/`]
- Discover: all stories with filters (experience, feeling, place, language, length, recency) [`#/discover`]
- Clips: vertical short-form feed, one URL per clip [`#/clips/:slug`]
- Topics index [`#/topics`] → Collection pages [`#/collection/:id`]
- Story profile: one per storyteller, shareable [`#/story/:slug`]
- Search: natural language [`#/search?q=`]
- Explore Jesus: the gospel [`#/jesus`]
  - Respond: Yes [`#/respond/yes`] · Know more [`#/respond/more`] · Talk to someone [`#/respond/talk`] · Not today [`#/respond/no`]
  - Common questions [`#/questions`]
- Footer / secondary: Share your story [`#/share`] · For churches [`#/partner`] · Founding partners [`#/invest`] · Privacy & safeguarding [`#/trust`] · Support now [`#/help`] · About this prototype [`#/about`] · Brand system [`#/brand`]

### Personal journey
- My Journey dashboard [`#/journey`]: progress, next step, church connection, conversations, saved stories, continue watching, data controls
- Ten discipleship modules [`#/journey/1` … `#/journey/10`]
- Church directory and consented introduction [`#/churches`]
- Story submission [`#/share`] → progress tracker [`#/share/status`]

### Church portal (separate authenticated shell)
- Landing [`#/partner`] → Registration & verification [`#/partner/register`]
- Dashboard [`#/partner/dashboard/{overview|referrals|followup|stories|resources|team|reporting}`]

### Administration (separate authenticated shell)
- [`#/admin/{overview|editorial|content|collections|churches|referrals|translations|campaigns|privacy|roles|audit|analytics}`]

### Investor experience (separate shell; not linked from the main nav)
- [`#/invest`]

## Key journeys (all demonstrable in the prototype)

**A. Curious visitor.** Home → *Watch Lea's story* (1 click, clip plays with subtitles) → ↓ next clip → *Full story* → film and transcript → "Could it become yours?" → *Explore who Jesus is*, or *watch another story*.

**B. Responder.** Story → Explore Jesus (5 short sections) → *Yes, I want to follow Jesus* → first-time / coming back / unsure → what it means → optional prayer → welcome film → next steps → Module 1 starts immediately with no account.

**C. New believer.** My Journey → modules → *Talk to a real person* (consented, simulated) → *Find a church* → choose → explicit consent to share first name and contact → referral timeline (sent → accepted → first contact → connected).

**D. Storyteller.** Share your story → about you → guided interview (before, the turn, what changed, today) → media upload or studio booking → granular permissions → submit → tracker (Draft → Submitted → Consent verified → Reviewed → Approved → Scheduled → Published), with correction and withdrawal.

**E. Church partner.** For churches → register (details → safeguarding → beliefs → data protection) → verification timeline → dashboard → accept and assign a referral → update status → record a milestone (fixed list) → upload a story with consent form.

**F. Administrator.** Editorial queue → verify consent → review → approve → publish (and escalate a safeguarding-flagged submission) → approve a church once all four checks pass → reassign a referral past 24h → create a collection (live immediately) → impact analytics and audit log.
