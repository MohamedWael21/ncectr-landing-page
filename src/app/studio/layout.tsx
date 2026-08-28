import type { Metadata } from "next";
import { metadata as studioMetadata, viewport } from "next-sanity/studio";

export { viewport };

export const metadata: Metadata = {
  ...studioMetadata,
  robots: {
    index: false,
    follow: false,
    googleBot: {
      index: false,
      follow: false,
    },
  },
};

export default function StudioLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body style={{ margin: 0, height: "100vh", overflow: "hidden" }} suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
