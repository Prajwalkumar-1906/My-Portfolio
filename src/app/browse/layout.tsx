import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Explore The Show | Prajwalkumar Madiwal",
  description:
    "Explore featured projects (PlaceWise, Chukta, PrepPilot), research publication, education, and community work of Prajwalkumar Madiwal."
};

export default function BrowseLayout({ children }: { children: React.ReactNode }) {
  return children;
}
