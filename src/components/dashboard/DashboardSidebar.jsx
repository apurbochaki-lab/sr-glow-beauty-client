import { getSessionServer } from "@/lib/sessions/session-server";
import SidebarClient from "./SidebarClient";

export default async function DashboardSidebar() {
    const user = await getSessionServer()
    const role = user?.role || "customer";

    return <SidebarClient role={role} user={user} />;
}