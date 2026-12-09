import { CONTACT, SOCIALS } from "@consts"

export type Profile = { NAME: string; LABEL: string; HREF: string }

// CONTACT.PROFILES joined with their SOCIALS links. Throws on a NAME that
// SOCIALS lacks, so a renamed or removed profile fails the build instead of
// dropping off the card.
export function contactProfiles(): Profile[] {
  return CONTACT.PROFILES.map(({ NAME, LABEL }) => {
    const social = SOCIALS.find((entry) => entry.NAME === NAME)
    if (!social) {
      throw new Error(`[contact] CONTACT.PROFILES names "${NAME}", and SOCIALS has no entry with that NAME.`)
    }
    return { NAME, LABEL, HREF: social.HREF }
  })
}
