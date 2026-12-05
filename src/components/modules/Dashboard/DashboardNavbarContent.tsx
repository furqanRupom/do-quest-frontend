"use client"

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { NavSection } from "@/types/dashboard.types";
import { UserInfo } from "@/types/user.types";
import { Menu, Search } from "lucide-react";
import { useEffect, useState } from "react";
import DashboardMobileSidebar from "./DashboardMobileSidebar";
import UserDropdown from "./UserDropdown";

interface DashboardNavbarProps {
    userInfo : UserInfo;
    navItems: NavSection[];
    dashboardHome : string
}

const DashboardNavbarContent = ({dashboardHome, navItems, userInfo} : DashboardNavbarProps) => {

    const [isOpen, setIsOpen] = useState(false);
    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
        const checkSmallerScreen = () => {
            setIsMobile(window.innerWidth < 768);
        }

        checkSmallerScreen();
        window.addEventListener("resize", checkSmallerScreen);

        return () => {
            window.removeEventListener("resize", checkSmallerScreen);
        };
    }, []);

  return (
    <header className="sticky top-0 z-30 flex w-full items-center gap-3 border-b border-border/70 bg-background/80 px-4 py-3 backdrop-blur-xl md:px-6">
      {/* Mobile Menu Toggle Button And Menu */}
      <Sheet open={isOpen && isMobile} onOpenChange={setIsOpen}>
          <SheetTrigger asChild className="md:hidden">
              <Button variant={"outline"} size={"icon"} aria-label="Open navigation menu">
                  <Menu className="h-5 w-5"/>
              </Button>
          </SheetTrigger>

          <SheetContent side="left" className="w-72 p-0">
              <DashboardMobileSidebar userInfo={userInfo} dashboardHome={dashboardHome} navItems={navItems} />
          </SheetContent>
      </Sheet>


      {/* Search Component */}
      <div className="flex flex-1 items-center">
          <div className="relative hidden w-full max-w-md sm:block">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"/>
              <Input
                type="text"
                placeholder="Search bounties, submissions…"
                aria-label="Search"
                className="h-9 rounded-full pl-9 pr-4"
              />
          </div>
      </div>


      {/* Right Side Actions */}
      <div className="flex items-center gap-2">
          {/* Notification */}

          {/* User Dropdown  */}
          <UserDropdown userInfo={userInfo}/>
      </div>
    </header>
  )
}

export default DashboardNavbarContent
