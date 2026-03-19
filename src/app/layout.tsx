import type { Metadata } from "next";
import { ThemeProvider } from "@/components/theme-provider";
import "@/index.css"; // Ensure this path is correct based on where index.css is relative to layout.tsx

export const metadata: Metadata = {
  title: "Jana Priya Botta",
  description: "Portfolio of Jana Priya Botta",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
