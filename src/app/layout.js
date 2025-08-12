import { Geist, Geist_Mono } from "next/font/google";
import "../../src/style/App.css";
// import { useState } from "react";
// import { createRoot } from 'react-dom/client'
// import { GloabelContext } from "./gloabelContext";
// import { createBrowserRouter, RouterProvider } from 'react-router'
// import App from './App.jsx'
// import Onboarding from "./componets/onboarding.jsx";
// import Frontpage from "./componets/Frontpage.jsx";
// import Explore from "./componets/Playlists.jsx";
// import Category from "./componets/Category.jsx";
// import Playlist from "./componets/Playlists.jsx";
// import Playing from "./componets/Playing.jsx";
// import Albums from "../componets/albums.jsx";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: {
    template:"%s | iplaymusic",
    default:"iplaymusic"
  }

};

export default function OnboardingLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
const MyProvider = ({ children }) => {
  const [color, setColor] = useState("light");
  return <GloabelContext.Provider value={{ color, setColor }}>{children}</GloabelContext.Provider>;
};