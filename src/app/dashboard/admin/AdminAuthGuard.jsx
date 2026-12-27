import { getSessionServer } from "@/lib/sessions/session-server";
import { redirect } from "next/navigation";

const AdminAuthGuard = async ({ children }) => {

    const user = await getSessionServer()

    if (!user) {
        redirect("/auth/login")
    }

    if (user?.role !== "admin") {
        redirect("/error/unauthorized")
    }

    return children;
};

export default AdminAuthGuard;