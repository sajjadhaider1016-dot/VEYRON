import type { Metadata } from "next";
import { signOut } from "../actions";

export const metadata: Metadata = { title: "No access" };

export default function NoAccessPage() {
  return (
    <>
      <h1 className="text-[1.4rem] font-medium tracking-[-0.02em]">No admin access</h1>
      <p className="mt-2 text-[0.92rem] text-graphite-muted">
        You are signed in, but this account has not been given a role. An administrator can grant access. See ADMIN-GUIDE.md.
      </p>
      <form action={signOut} className="mt-6">
        <button type="submit" className="text-[0.9rem] text-signal-600 underline-offset-4 hover:underline">
          Sign out
        </button>
      </form>
    </>
  );
}
