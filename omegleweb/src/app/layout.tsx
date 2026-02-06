import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Icognito | Random video and voice chat with random people",
  description: "Random video and voice chat with random people",
};

{
  /*export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}*/
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
