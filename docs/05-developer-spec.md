# Stage 5 — Developer specification

## 1. Three levels of build

| | Clickable prototype (this repo) | Functional MVP (Zürich, ~4–5 months) | Global production |
|---|---|---|---|
| Frontend | Static HTML/CSS/vanilla JS, hash routing | **Next.js (App Router) + TypeScript**, SSR/ISR for SEO and Open Graph, same design tokens | Same, edge-rendered, per-region |
| Content | JSON file | Headless CMS: **Sanity** (localised fields, editorial workflow, roles) | Same + translation vendor integration |
| Video | MP4 progressive + WebVTT | **Mux** (or Cloudflare Stream): HLS adaptive, signed thumbnails, captions, playback data | + multiple audio tracks, regional CDNs |
| Data | localStorage | **PostgreSQL** (Supabase, Swiss/EU region) with row-level security | Managed Postgres, read replicas, per-region residency |
| Auth | none | Email magic link (Supabase Auth / Auth.js); passkeys; 2FA mandatory for church and admin roles | SSO for large church networks |
| Search | keyword lexicon | Postgres full-text + small embedding index (pgvector) over stories only, with no query logging | Typesense/Algolia, multilingual |
| i18n | dictionary + fallback | `next-intl`, ICU messages, locale routing `/de/…`, CMS-localised content | 20+ locales, RTL |
| Analytics | local opt-in log | **Plausible** or self-hosted **Umami** (cookieless) + first-party event table | Same, aggregate warehouse |
| Messaging | simulated | Postmark (email), Twilio (SMS/WhatsApp), only after explicit consent | + regional providers |
| Hosting | any static host | Vercel (fra1) or Infomaniak/Exoscale (CH) for data, Cloudflare CDN | Multi-region, IaC (Terraform) |

**Don't over-engineer the MVP:** one Next.js app, one Postgres, one CMS, one video provider. The church portal and admin are role-gated sections of the same app, not separate products.

## 2. Data model (core tables)
```
person(id, created_at, locale, deleted_at)                      -- minimal; most visitors never become a person
account(person_id, email, email_verified_at, role)               -- only if they create one
consent(id, person_id, purpose, granted_at, withdrawn_at, text_version, source)
   purposes: contact_request | church_referral | email_series | account | analytics | story_publication | story_translation | story_promo | story_church_share
response(id, kind[yes|more|talk], subtype[first|recommit|unsure], story_id?, locale, created_at)   -- no person link unless they opt into contact; 'no' is never stored
contact_request(id, person_id, method, contact_enc, language, region, age_band, message_enc, status, assigned_to, sla_due_at)
church(id, name, city, geo, languages[], denomination, support[], status[applied|verified|suspended], safeguarding_lead, dpa_signed_at)
church_member(church_id, user_id, role[church_admin|followup_leader|contributor], background_check_at, training_at)
referral(id, person_id, church_id, consent_id, status[sent|accepted|returned|contacted|meeting|connected|closed], assigned_member, sla_due_at, accepted_at)
milestone(referral_id, kind[visited|course|group|baptised|serving], recorded_by, created_at)   -- fixed list, no free text
story(id, slug, storyteller_id, status[draft|submitted|consent_verified|reviewed|approved|scheduled|published|archived|withdrawn], region, topics[], collections[], palette, sensitive_note)
story_locale(story_id, locale, headline, dek, chapters_json, transcript, status)
story_asset(story_id, format[discover|encounter|story], mux_asset_id, duration, captions[{locale, vtt_url, status}], audio_tracks[])
collection(id, title{locale}, subtitle{locale}, story_ids[], published)
module(n, locale, title, film_story_id, scripture_ref, scripture_text, explanation, question, prayer, next_step)
journey_progress(person_id, module_n, completed_at)              -- reflections stay on-device unless the user opts into sync
campaign(id, name, channel, utm, landing, qr_code, starts_at)
event(id, name, props_json, campaign, created_at)                 -- consented, anonymous, no person_id
audit_log(id, actor_id, action, entity, entity_id, created_at)    -- append-only
data_request(id, person_id, kind[export|delete|withdraw_story], due_at, completed_at)
```
Encrypt personal free text and contact fields at application level (`*_enc`, libsodium sealed boxes; keys in KMS). Church partners can only read referrals where `church_id` matches and `assigned_member = auth.uid()` (or the church_admin role), enforced with Postgres RLS.

## 3. Roles & permissions
Public visitor · Registered participant · Story contributor · Church partner (admin) · Church follow-up leader · Content editor · Translator · Platform administrator. The capability matrix is implemented at `#/admin/roles`. Key rules: platform admins see referral *status* but not contact details; follow-up leaders see only referrals assigned to them; revealing a contact is logged.

## 4. Functional requirements (MVP)
1. The homepage shows ≥3 stories above the fold at 1280×720; a clip plays in ≤1 interaction.
2. Each story has three formats, its own URL, and Open Graph image, title and description (server-rendered).
3. The player supports play/pause, scrub, ±10s, volume and mute, captions (multi-locale), speed, quality (HLS), full screen, keyboard (Space/K, J/L, arrows, M, C, F), continue watching, and quartile completion events.
4. Previews autoplay muted, one at a time, never with sound, and are disabled by reduced-motion and Save-Data.
5. The gospel and all responses are available without an account; "Not today" stores nothing.
6. The Yes flow distinguishes first-time, recommitment and unsure, and offers Module 1 without sign-up.
7. Contact requests: consent required; under-16 path routes to guardian/youth pathways; crisis language shows emergency resources first and flags for human review.
8. Church referral only after explicit, church-specific consent; 24h acceptance SLA; auto-escalation and reassignment.
9. Story submissions: granular permissions; nothing publishes without the consent-verified and reviewed stages; withdrawal within 48h.
10. Admin: editorial workflow, church approvals, collections, translations, campaigns, data requests and audit log.
11. EN/DE at launch; adding a locale requires no code duplication.

## 5. External integrations
Mux (video) · Sanity (CMS) · Supabase/Postgres (data, auth, RLS) · Postmark (email) · Twilio (SMS/WhatsApp) · Plausible/Umami (analytics) · Cloudflare (CDN, WAF, Turnstile on forms) · DeepL API + human review (translation drafts) · Sentry (errors) · Better Stack (uptime).

## 6. Security, privacy & safeguarding
- Swiss revFADP + GDPR. Religious belief is a special category, so we use explicit consent per purpose and a DPIA before launch. Data is stored in CH/EU, with DPAs signed with every processor and partner church.
- TLS everywhere, HSTS, CSP, encrypted columns, KMS-held keys, least-privilege roles, mandatory 2FA for staff and church roles, rate limiting, Turnstile on public forms.
- Retention (default): contact requests 12 months; referrals deleted from the platform 90 days after acceptance; analytics anonymous, 13 months; consent records kept for the life of the story + 3 years.
- Safeguarding: verified partners, background checks, training, no one-to-one contact with under-16s, a named safeguarding lead with a 4h response target, and escalation for abuse, suicide and crisis content.
- No AI-generated pastoral advice. Automated systems may route, but never counsel.
- Backups: daily encrypted snapshots, point-in-time recovery for 7 days, quarterly restore test.

## 7. Performance & accessibility targets
WCAG 2.2 AA (the prototype passes axe-core on 13 audited views). LCP < 2.5s on 4G (preload the poster, AVIF/WebP, responsive sizes), CLS < 0.05, INP < 200ms. Video starts in < 1.5s via HLS with a low first rendition. JS budget for the home route < 120KB gzip.

## 8. Measurement framework
Reach (unique people) → Engagement (plays, 50% completion) → Gospel invitations viewed → **Explicit Yes** (first / recommit) → Contact requests → Referrals accepted → Discipleship started → Discipleship continued at 30/90 days → Baptisms reported. Every figure is labelled **Target / Estimate / Demo / Verified**. Views are never reported as decisions.

## 9. Development priorities & launch dependencies
1. Real, consented stories (6 minimum at launch) — *blocking*
2. Legal: DPIA, privacy notice, consent texts, DPA templates for churches — *blocking*
3. Safeguarding policy, follow-up team trained, escalation rota — *blocking*
4. 10 verified Zürich partner churches — *blocking for referrals*
5. Next.js app + CMS + Mux + Postgres with RLS
6. Gospel and discipleship content reviewed theologically (DE/EN)
7. Analytics with consent, campaign tooling, QR short links

## 10. Acceptance criteria (samples)
- *Given* a first-time mobile visitor, *when* the home page loads, *then* a playable story occupies the first viewport and a play action starts video within 1.5s on 4G.
- *Given* a user chooses "Not today", *then* no record is created server-side and no marketing audience is updated.
- *Given* a referral is not accepted within 24h, *then* the platform alerts the church, at 30h offers reassignment, and the person is informed without re-entering data.
- *Given* a storyteller withdraws a published story, *then* it is unpublished from all surfaces within 48h and the partner churches are notified.
- *Given* a church follow-up leader, *when* they open referrals, *then* they see only those assigned to them, and each contact reveal writes an audit entry.
