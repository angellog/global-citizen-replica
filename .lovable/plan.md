

## Enhanced Admin Dashboard Plan

The current Admin page (843 lines) has 3 tabs: Programs, Leads, and Team. We'll add 3 new tabs and an analytics section, splitting into separate component files to keep things manageable.

### New Structure

The monolithic `Admin.tsx` will be refactored into modular components:

```text
src/pages/Admin.tsx                          (main shell, stats, tabs)
src/components/admin/AdminAnalytics.tsx       (NEW - charts section)
src/components/admin/AdminNewsletterTab.tsx   (NEW - newsletter subscribers tab)
src/components/admin/AdminQuizTab.tsx         (NEW - quiz responses tab)
src/components/admin/AdminCaseStudiesTab.tsx  (NEW - case studies management tab)
src/components/admin/ProgramFormDialog.tsx    (extracted from Admin.tsx)
src/components/admin/TeamFormDialog.tsx       (extracted from Admin.tsx)
src/components/admin/CaseStudyFormDialog.tsx  (NEW - create/edit case studies)
```

### What Gets Added

**1. Analytics Section (above tabs)**
- Replace the simple 4-stat cards with an expanded overview that includes:
  - 6 stat cards: Programs, Leads, Team, Newsletter Subscribers, Quiz Responses, Case Studies
  - **Leads Over Time** bar chart (recharts) - groups `contact_submissions.created_at` by month
  - **Popular Programs** horizontal bar chart - counts leads per program using `contact_submissions.program_id`

**2. Newsletter Subscribers Tab**
- Table listing email and subscription date
- Delete button per subscriber
- Export to CSV button (client-side download)
- Total count badge

**3. Quiz Responses Tab**
- Table listing email, date, recommended programs, and a collapsible answers JSON viewer
- Delete button per response (requires adding a DELETE RLS policy for admins on `quiz_responses`)

**4. Case Studies Tab**
- Table listing title, category, published status, read time, and date
- Toggle published/unpublished inline
- Create/Edit dialog with fields: title, slug, category, summary, content, image URL, read time, published
- Delete button

### Database Changes

One migration needed:
- Add DELETE policy on `quiz_responses` for admins (currently admins can only SELECT)

### Technical Details

- **Charts**: Uses `recharts` (already installed) with `BarChart` for leads-over-time and programs popularity
- **Data queries**: All new tabs use `useQuery` with `enabled: !!user && isAdmin` guard
- **CSV export**: Client-side `Blob` + download for newsletter subscribers
- **Tabs update**: TabsList grows from 3 to 6 tabs (Programs, Leads, Team, Newsletter, Quiz, Case Studies), with an Analytics card section above
- **Total files created**: 6 new component files
- **Total files modified**: 1 (Admin.tsx - refactored to import new components)
- **Migration**: 1 (admin DELETE policy on quiz_responses)

