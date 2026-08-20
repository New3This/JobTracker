import "./globals.css";
import { JobProvider } from "./context/JobContent";
import Navbar from "./components/Navbar";
import { getUser } from "./lib/auth";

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
      </body>
    </html>
  );
}
