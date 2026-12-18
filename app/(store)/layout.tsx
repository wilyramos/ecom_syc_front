
import Footer from "@/components/home/Footer";
import NavBar from "@/components/navigation/NavBar";
import { metadata as globalMetadata } from "@/app/layout";
import type { Metadata } from "next";
import WhatsappButton from "@/components/home/WhatsappButton";
import TikTokPixel from "@/components/tiktok/TikTokPixel";
import ChristmasExperience from "@/src/components/christmas/ChristmasExperience";

export const metadata: Metadata = {
  ...globalMetadata,
  title: {
    default: "S&C Mobile",
    template: "%s | S&C Mobile",
  },
  description:
    "Tienda online de tecnología, iPhones y accesorios originales en Perú. Garantía y soporte oficial.",
  openGraph: {
    ...globalMetadata.openGraph,
    siteName: "S&C Mobile",
    type: "website",
  },
};

const SHOW_HALLOWEEN = false;
const SHOW_CHRISTMAS = true;

export default function StoreLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div
      className={`flex flex-col min-h-screen ${
        SHOW_HALLOWEEN ? "halloween-theme" : ""
      }`}
    >
      <TikTokPixel />

      <header className="fixed top-0 z-50 w-full">
        <NavBar />
      </header>

      <main className="flex-1 pt-24 md:pt-36">
        {children}
      </main>

      <Footer />

      <WhatsappButton />


      {SHOW_CHRISTMAS && <ChristmasExperience />}
    </div>
  );
}
