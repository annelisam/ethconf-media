# ETHConf Media Application form (https://ethconf.com/apply/media)

Reached without a login: the browser already had an active ETHGlobal session, so "Continue to Application" went straight to the form. Nothing was typed or submitted.

## Intro page (before Continue)
- "Before we start": Media accreditation is granted to outlets. The primary journalist or creator from the outlet should submit the application. Once accredited, you'll be able to share ticket codes with your colleagues covering the event.
- Checkbox: "Yes, I am the primary applicant" (must be ticked to enable the button)
- Link-button: "Continue to Application"

## Media Accreditation Rules (info box)
- Active coverage: Accreditation is reserved for journalists and creators actively covering the Ethereum ecosystem.
- One pass per person: Passes are non-transferable and tied to the applicant above.
- No paid promotion: Accreditation is for editorial coverage, not sponsored or paid content.
- Embargoes: Any embargoed announcements shared on-site must be respected until the stated release time.
- "Review typically takes 2-4 weeks. You will be notified by email with a decision."

## How are you covering ETHConf?  (helper: "Pick the option that best describes your work.")
Two selectable cards (button-style radio):
1. Traditional Media — "Staff or freelance journalist covering for an established outlet (newspaper, magazine, wire, TV, radio)."
2. New Media — "Independent creator, podcaster, video host, or newsletter writer covering the Ethereum ecosystem."

## Outlet Details  (helper: "Applications are accredited at the outlet level. Once your outlet is accepted, you can distribute seats to colleagues covering the event.")
| Label | Type | Required | Placeholder/helper |
|---|---|---|---|
| Outlet Name | text input | not marked | Your outlet name |
| Website | text input | not marked | https://your-outlet.com |

## Applicant Information
| Label | Type | Required | Placeholder/helper/prefill |
|---|---|---|---|
| Email | text input, disabled/readonly | — | prefilled from account (ethglobal.com address) |
| First Name | text input | not marked | prefilled "Annelisa" |
| Last Name | text input | not marked | prefilled "Moody" |
| Title / Role | text input | not marked | Senior Reporter, Host, Editor, etc. |
| Current City | combobox (city search autocomplete; not a fixed dropdown) | not marked | "Search for a city..." ; prefilled "Los Angeles, United States" |
| X (Twitter) | text input with "@" prefix | not marked | handle |
| LinkedIn | text input | not marked | https://linkedin.com/in/you |

## Coverage Details
| Label | Type | Required | Helper text |
|---|---|---|---|
| Recent coverage links | textarea | * required | Paste links to 3–5 pieces you've published in the last 12 months. One URL per line. |
| What do you plan to cover at the event? | textarea | * required | Angles, topics, people you hope to interview. A few sentences is plenty. |
| Audience reach | textarea | not marked | Monthly circulation, podcast downloads, newsletter subscribers, or social following — whatever best describes your reach. |
| Previous crypto / Ethereum event coverage | textarea | not marked | Have you covered ETHGlobal events or other crypto conferences before? Share links if so. |
| Equipment or special access needs | textarea | not marked | Camera crew, podcast booth, interview space, livestream rights — anything we should plan for. |

## Consent & submit
- Checkbox: "By selecting this checkbox, I confirm that I have read and agree to the ETHGlobal code of conduct, Terms of Service (https://ethglobal.com/rules), and the Privacy Policy (https://ethglobal.com/privacy)."
- Button: "Submit Application" (disabled until the form is valid) — NOT clicked.

No <select> dropdowns; the only picker is the Current City autocomplete.
