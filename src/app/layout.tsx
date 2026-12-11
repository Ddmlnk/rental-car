import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header/Header";
import Providers from "./providers";

export const metadata: Metadata = {
  title: "RentalCar — Car Rental Service",
  description:
    "Find and rent your perfect car. Browse our catalog and book online.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>
        <Providers>
          <Header />
          {children}
        </Providers>
      </body>
    </html>
  );
}
