export interface GuestbookEntry {
  id: string;
  name: string;
  handle?: string;
  avatarColor: string;
  note: string;
  date: string;
  isApproved: boolean;
}

export const APPROVED_GUESTBOOK_ENTRIES: GuestbookEntry[] = [
  {
    id: "wish-1",
    name: "Engineering Peer",
    handle: "RRCE",
    avatarColor: "bg-red-600",
    note: "Appreciate your mentorship and guidance for student club events at RRCE!",
    date: "Dec 2026",
    isApproved: true
  },
  {
    id: "wish-2",
    name: "Community Member",
    handle: "Bengaluru Tech Community",
    avatarColor: "bg-blue-600",
    note: "Great technical writing on LinkedIn and practical discussions at meetups.",
    date: "Nov 2026",
    isApproved: true
  }
];
