import DashboardNavbar from "@/components/PrivateNavBar";
import PublicNavBar from "@/components/PublicNavBar";
import { currentUser } from "@clerk/nextjs/server";

export default async function Layout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const user = await currentUser();

  return (
    <main className="relative">
      {user ? <DashboardNavbar /> : <PublicNavBar />}
      <section className="pt-6">{children}</section>
    </main>
  );
}
