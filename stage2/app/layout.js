import "./globals.css";

export const metadata = {
  title: "Campus Notifications — Priority Inbox",
  description: "Campus notification platform with priority-based inbox for placements, results, and events.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
