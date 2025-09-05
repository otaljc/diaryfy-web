import { Analytics } from "@vercel/analytics/next";
import { Scripts } from "@/components/scripts/scripts";

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      {children}
      <Analytics />
      <Scripts />
    </>
  );
}
