export const metadata = {
  title: "Scam Help for Nonprofits",
  description: "A helper's page for sitting with a victim and checking a photo together.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ font: "16px/1.6 system-ui, sans-serif" }}>{children}</body>
    </html>
  );
}
