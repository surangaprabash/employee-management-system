import "./globals.css";

export const metadata = {
  title: "Employee Management System",
  description: "Mini HR and attendance system",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}