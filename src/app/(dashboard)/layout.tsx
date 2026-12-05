export const dynamic = "force-dynamic";
import DashboardNavbar from "@/components/modules/Dashboard/DashboardNavbar"
import DashboardSidebar from "@/components/modules/Dashboard/DashboardSidebar"
import React from "react"

const RootDashboardLayout = async ({children} : {children: React.ReactNode}) => {
  return (
    <div className="flex h-screen overflow-hidden bg-background">
        {/* Dashboard Sidebar */}
        <DashboardSidebar />

        <div className="flex flex-1 flex-col overflow-hidden">
            {/* DashboardNavbar */}
            <DashboardNavbar />
            {/* Dashboard Content */}
            <main className="relative flex-1 overflow-y-auto bg-muted/20">
                <div
                    className="pointer-events-none absolute inset-x-0 top-0 h-64 bg-gradient-to-b from-primary/[0.04] to-transparent"
                    aria-hidden="true"
                />
                <div className="relative mx-auto w-full max-w-[1600px] p-4 md:p-6 lg:p-8">
                    {children}
                </div>
            </main>
        </div>
    </div>
  )
}

export default RootDashboardLayout
