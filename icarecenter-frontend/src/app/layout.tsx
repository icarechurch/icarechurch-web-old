import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import App from "./App";
import "../index.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://icarecenter.netlify.app"),
  icons: { icon: "/favicon.ico" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <App>{children}</App>
      </body>
    </html>
  );
}
