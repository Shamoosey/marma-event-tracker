"use server";
import { redirect } from "next/navigation";
import { getCurrentSession } from "@/lib/auth";
import LogoutButton from "@/components/LogoutButton";

export default async function Home() {
  const session = await getCurrentSession();

  if (!session || session.user == null) {
    redirect("/login");
  }

  return (
    <div>
      <div>Welcome {session.user.userName}!</div>
      <div>Your account is {session.user.emailVerified ? "" : "not"} verified.</div>
      <LogoutButton />
    </div>
  );
}
