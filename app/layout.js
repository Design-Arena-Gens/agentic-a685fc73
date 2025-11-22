import "./globals.css";

export const metadata = {
  title: "كلمة نور",
  description: "غلاف بصري لكلمة نور"
};

export default function RootLayout({ children }) {
  return (
    <html lang="ar" dir="rtl">
      <body>{children}</body>
    </html>
  );
}
