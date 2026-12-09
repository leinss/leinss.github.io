import type { APIRoute } from "astro"
import { readFile } from "node:fs/promises"
import { join } from "node:path"
import sharp from "sharp"
import { CONTACT, SITE } from "@consts"
import { contactProfiles } from "@lib/contact"

// The "Save contact" file on /hi: vCard 3.0 (RFC 2426), built from the same
// constants as the page. Profiles go in as URL lines with an X-ABLabel, the
// form Apple Contacts and Google Contacts both read and export; Samsung
// Contacts keeps the links and drops the labels.

// RFC 2426 section 4: backslash, comma, semicolon and newline are escaped in
// text values.
const text = (value: string) =>
  value.replace(/\\/g, "\\\\").replace(/\n/g, "\\n").replace(/([,;])/g, "\\$1")

// RFC 2425 section 5.8.1: lines longer than 75 octets are folded with CRLF and
// one space. Every value here is ASCII, so one character is one octet; the
// check below fails the build if that stops being true.
const fold = (line: string) => {
  if (!/^[\x20-\x7e]*$/.test(line)) {
    throw new Error(`[vcard] non-ASCII or control character in line: ${line.slice(0, 40)}`)
  }
  const parts: string[] = []
  for (let i = 0; i < line.length; i += i === 0 ? 75 : 74) {
    parts.push(line.slice(i, i === 0 ? 75 : i + 74))
  }
  return parts.join("\r\n ")
}

export const GET: APIRoute = async ({ site }) => {
  const [first, ...rest] = SITE.NAME.split(" ")
  const last = rest.join(" ")

  // A 256 px square JPEG keeps the file small; the source is 4060x5904.
  const photo = await sharp(await readFile(join(process.cwd(), "src/assets/profile.jpg")))
    .resize(256, 256, { fit: "cover", position: "top" })
    .jpeg({ quality: 80 })
    .toBuffer()

  const lines = [
    "BEGIN:VCARD",
    "VERSION:3.0",
    `N:${text(last)};${text(first)};;;`,
    `FN:${text(SITE.NAME)}`,
    `TITLE:${text(CONTACT.TITLE)}`,
    `EMAIL;TYPE=INTERNET:${CONTACT.EMAIL}`,
    `URL:${new URL("/", site).toString()}`,
    "item1.URL:" + CONTACT.LINE,
    "item1.X-ABLabel:LINE",
    ...contactProfiles().flatMap((entry, index) => [
      `item${index + 2}.URL:${entry.HREF}`,
      `item${index + 2}.X-ABLabel:${text(entry.LABEL)}`,
    ]),
    `PHOTO;ENCODING=b;TYPE=JPEG:${photo.toString("base64")}`,
    "END:VCARD",
  ]

  return new Response(lines.map(fold).join("\r\n") + "\r\n", {
    headers: { "Content-Type": "text/vcard; charset=utf-8" },
  })
}
