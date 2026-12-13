// Slides: nextjs/nextjs-example.md ("Next.js Example")
// Step 1, "4. Styling": the RootLayout imports the global CSS file; "3. Routing": it wraps every page (children).
// : import global css file to top level component
import '@/app/ui/global.css';
import { inter } from '@/app/ui/fonts';

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} antialiased`}>{children}</body>
    </html>
  );
}