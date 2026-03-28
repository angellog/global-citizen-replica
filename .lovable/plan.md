

## Clean Up Program Display Images

### Problem
Multiple programs have `NULL` images (showing a generic fallback) or potentially mismatched Unsplash photos that don't represent the intended country/program.

### Programs Needing Image Updates

**NULL images (4 programs) — using generic fallback:**
1. Antigua & Barbuda Citizenship
2. Grenada Citizenship by Investment
3. Malta Citizenship by Naturalization
4. St. Kitts & Nevis Citizenship

**Potentially mismatched images (6 programs) — need country-accurate replacements:**
5. El Salvador Crypto Citizenship — current photo unclear origin
6. Latvia Golden Visa — current photo unclear origin
7. Paraguay Residency — current photo unclear origin
8. São Tomé Citizenship — generic tropical beach, not São Tomé specific
9. Serbia Exceptional Merit — current photo unclear origin
10. Vanuatu Citizenship — generic beach, not Vanuatu specific

**Already correct (keep as-is):**
- Greece (Santorini), Spain, Thailand, UAE (Dubai skyline), Turkey (Cappadocia), Hungary (Budapest), Portugal (Lisbon), Malaysia (KL Towers), Argentina (Buenos Aires), Botswana (safari), Caribbean hub (St. Kitts beach)

### Implementation

Single database migration to update `image_url` for all 10 programs above with verified, country-representative Unsplash photos:

| Program | New Image |
|---|---|
| Antigua & Barbuda | Antigua turquoise beach/harbor |
| Grenada | Grenada coastline/St. George's |
| Malta | Valletta harbor panorama |
| St. Kitts & Nevis | St. Kitts coastline/Basseterre |
| El Salvador | San Salvador cityscape with volcano |
| Latvia | Riga old town skyline |
| Paraguay | Asunción city skyline |
| São Tomé | São Tomé tropical coastline |
| Serbia | Belgrade Kalemegdan/cityscape |
| Vanuatu | Vanuatu tropical island aerial |

All images will use Unsplash URLs with `w=800&auto=format&fit=crop` parameters for consistent sizing.

### Technical Details
- **Changes**: 1 database migration (10 UPDATE statements)
- **No code changes** needed — `ProgramCard` and `ProgramDetail` already render `image_url` correctly

