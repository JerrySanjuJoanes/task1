"use client";
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { SidePanel } from "../components/SidePanel";
import { NavBar } from "../components/NavBar";
import { Box } from "@mui/material";
import Providers from "./providers";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import { usePathname } from "next/navigation";

// import { AppRouterCacheProvider } from '@mui/material-nextjs/v15-appRouter';


const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const PUBLIC_ROUTES = ["/login"];

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
    const pathname = usePathname();
  const isPublicRoute = PUBLIC_ROUTES.includes(pathname);
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Providers>
          <ProtectedRoute>
            {isPublicRoute ? (
            
              <>{children}</>
            ) : (
              
              <Box sx={{ display: "flex" }}>
                <NavBar />
                <Box sx={{ display: "flex" }}>
                  <SidePanel />
                </Box>
                <Box sx={{ display: "flex", overflow: "auto" }}>
                  {children}
                </Box>
              </Box>
            )}
          </ProtectedRoute>
        </Providers>
      </body>
    </html>
  );
}
