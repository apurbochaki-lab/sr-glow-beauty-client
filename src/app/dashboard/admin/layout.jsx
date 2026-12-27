import { Suspense } from "react";
import AdminAuthGuard from "./AdminAuthGuard";

const AdminLayout = async ({ children }) => {

    return (
        <div className="admin-dashboard-layout">
            <main className="flex-1">

                <Suspense fallback={<div className="p-8 text-center">Checking authorization...</div>}>

                    <AdminAuthGuard>
                        {children}
                    </AdminAuthGuard>

                </Suspense>

            </main>
        </div>
    );
};

export default AdminLayout;