"use client";
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { SidePanel } from "../components/SidePanel";
import { NavBar } from "../components/NavBar";
import { Box } from "@mui/material";
import Providers from "./providers";

// import { AppRouterCacheProvider } from '@mui/material-nextjs/v15-appRouter';


const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Providers>
          {/* <AppRouterCacheProvider> */}
          <Box sx={{ display: 'flex' }}>
            <NavBar/>
            <Box sx={{display:'flex'}}>
              <SidePanel/>
            </Box>
            <Box sx={{display:'flex',overflow:'auto'}}>
              {children}
            </Box>
          </Box>
          {/* </AppRouterCacheProvider> */}
        </Providers>
      </body>
    </html>
  );
}
