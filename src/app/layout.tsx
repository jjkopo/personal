import "./globals.css";

export const metadata = {
  title: "Justin Kim",
  description:
    "Software engineer specializing in secure, high-performance payment and transaction systems.",
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
