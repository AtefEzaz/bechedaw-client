import "./globals.css";
import { Plus_Jakarta_Sans } from "next/font/google";
import Navbar from "./components/Navbar";
import Chat from "./components/Chat";
import Footer from "./components/Footer";
import CommandBar from "./components/CommandBar";
const font = Plus_Jakarta_Sans({ subsets: ["latin"] });
export const metadata = { title: "Bechedaw.com | Buy and sell pre-owned goods" };
export default function Layout({ children }: { children: React.ReactNode }) {
  return <html lang="en" data-scroll-behavior="smooth"><body className={font.className}><Navbar /><main className="min-h-[60vh]">{children}</main><Footer /><Chat /><CommandBar /></body></html>;
}
