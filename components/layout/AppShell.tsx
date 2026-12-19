"use client";
import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import FurnitureNavbar from "@/components/furniture/FurnitureNavbar";
import FurnitureFooter from "@/components/furniture/FurnitureFooter";
export default function AppShell({children}:{children:ReactNode}){const pathname=usePathname();const minimal=pathname.startsWith("/private")||pathname.startsWith("/login")||pathname.startsWith("/register")||pathname.startsWith("/verify");return <>{!minimal&&<FurnitureNavbar/>}{children}{!minimal&&<FurnitureFooter/>}</>}
