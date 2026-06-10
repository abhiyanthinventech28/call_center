export const CONTACT_SERVICES = [
  "Medical Transcription",
  "Medical Coding",
  "Language Translation",
  "Call Center Services",
  "Technology Consulting",
  "Other",
] as const

export type ContactService = (typeof CONTACT_SERVICES)[number]

export function contactUrl(service?: string) {
  if (!service) return "/contact"
  return `/contact?service=${encodeURIComponent(service)}`
}

export function isValidContactService(value: string | null): value is ContactService {
  return value !== null && (CONTACT_SERVICES as readonly string[]).includes(value)
}
