import john from "@/assets/team-john-halftone.jpg.asset.json";
import david from "@/assets/team-david-halftone.jpg.asset.json";
import joshua from "@/assets/team-joshua-halftone.jpg.asset.json";
import sam from "@/assets/team-sam-halftone.jpg.asset.json";

export type TeamMember = { name: string; role: string; photo?: string };
export const teamMembers: TeamMember[] = [
  { name: "Remilekun Adeagbo", role: "Founder & Team Lead" },
  { name: "John Eric", role: "Head Of Growth", photo: john.url },
  { name: "David Victor", role: "Head Of Design", photo: david.url },
  { name: "Joshua Kelvin", role: "Head Of Wholesale & B2B", photo: joshua.url },
  { name: "Sam A", role: "Retention", photo: sam.url },
];
