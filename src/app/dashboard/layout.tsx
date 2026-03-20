import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sandbox",
  description: "Sandbox Application",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-neutral-200">
        <main>{children}</main>
      </body>
    </html>
  );
}
