import type { Metadata } from "next";
import { AdminWorkspace } from "@/components/admin/AdminWorkspace";

export const metadata: Metadata = {
  title: "Talent Operations | Admin Workspace",
  description:
    "Nordxpert Talent Operations interactive prototype for vacancy management, candidate database, AI screening, and GDPR consent.",
};

export default function AdminPage() {
  return <AdminWorkspace />;
}
