import type { Metadata } from "next";
import "@/app/globals.css";
import { AuthProvider } from "@/contexts/AuthContext";
import AppShell from "@/components/layout/AppShell";
export const metadata:Metadata={title:"نُما | مبلمان و اشیای ماندگار",description:"مبلمان و اشیای چوبی با اصالت؛ برای خانه‌هایی که داستان خودشان را دارند."};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="fa" dir="rtl"><body><AuthProvider><AppShell>{children}</AppShell></AuthProvider></body></html>}
