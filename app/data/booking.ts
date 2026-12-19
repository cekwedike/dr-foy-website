// Meeting types offered on /book. The ids, lengths and rules are enforced by the
// booking service (lib/config.js there); keep the two lists in step.
export const meetingTypes = [
  { id: "speaking", label: "Speaking enquiry", minutes: 30, detail: "For a keynote, panel or session at your event." },
  { id: "advisory", label: "Advisory call", minutes: 60, detail: "Strategy for your organisation or venture." },
  { id: "media", label: "Media interview", minutes: 30, detail: "Press, podcast or editorial interviews." },
  { id: "partnership", label: "Partnership call", minutes: 30, detail: "Brands and organisations proposing a collaboration." }
] as const;

export type MeetingTypeId = (typeof meetingTypes)[number]["id"];

export const isMeetingType = (value: string | null | undefined): value is MeetingTypeId =>
  meetingTypes.some((type) => type.id === value);
