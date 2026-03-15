import { Poppins } from "next/font/google";
import "./globals.css";
import ServiceWorkerRegister from "./serviceWorker";


const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300","400","500","600","700"],
});

export const metadata = {
  title: "Relay Messenger",
  description: "WebSockets Messaging App",
  manifest: "/manifest.json"
  
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={poppins.className}>
        <ServiceWorkerRegister/>
        {children}
      </body>
    </html>
  );
}