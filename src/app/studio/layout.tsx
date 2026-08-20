import { metadata, viewport } from "next-sanity/studio";

export { metadata, viewport };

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
