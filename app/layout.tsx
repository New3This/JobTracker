import "./globals.css";
import { JobProvider } from "./context/JobContent";
import Navbar from "./components/Navbar";
import { getUser } from "./lib/auth";
import { Metadata } from "next";
import Footer from "./components/Footer";

export const metadata: Metadata = {
  title: "Job Tracker",
  description: "A job tracking application built with Next.js, TypeScript and Prisma",
};

export default async function Layout({
  modal,
  children

}: { modal: React.ReactNode, children: React.ReactNode }) {

      const user = await getUser();
  
  return (
    <html lang="en">
      <body className="min-h-full flex flex-col">
        <Navbar user={user}/>
        <JobProvider>
          {children}
          {modal}
        </JobProvider>
        <Footer/>
      </body>
    </html>
  );
}
