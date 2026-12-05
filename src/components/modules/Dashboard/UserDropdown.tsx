"use client"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { userLogout } from "@/services/auth.service"
import { UserInfo } from "@/types/user.types"
import { Key, LogOut, User } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"

interface UserDropdownProps{
    userInfo : UserInfo
}

const UserDropdown = ({ userInfo }: UserDropdownProps) => {
    const router = useRouter()

    const handleLogout = async () => {
        await userLogout()
        router.push("/sign-in")
    }
  return (
    <DropdownMenu>
        <DropdownMenuTrigger asChild>
            <Button
              variant={"outline"}
              size={"icon"}
              className="rounded-full border-primary/25 bg-primary/10 text-primary hover:bg-primary/15"
              aria-label="Open user menu"
            >
                <span className="text-sm font-semibold">
                    {userInfo.name.charAt(0).toUpperCase()}
                </span>
            </Button>
        </DropdownMenuTrigger>

        <DropdownMenuContent align={"end"} className="w-60">
            <DropdownMenuLabel>
                <div className="flex flex-col space-y-1">
                    <p className="text-sm font-semibold text-foreground">
                        {userInfo.name}
                    </p>
                    <p className="truncate text-xs text-muted-foreground">
                        {userInfo.email}
                    </p>
                    <p className="text-[11px] font-medium uppercase tracking-wide text-primary">
                        {userInfo.role.toLowerCase().replace("_", " ")}
                    </p>
                </div>
            </DropdownMenuLabel>

            <DropdownMenuSeparator />

            <DropdownMenuItem asChild>
                <Link href={"/profile"} className="w-full cursor-pointer">
                    <User className="mr-2 h-4 w-4" />
                    My Profile
                </Link>
            </DropdownMenuItem>

            <DropdownMenuItem asChild>
                <Link href={"/settings"} className="w-full cursor-pointer">
                    <Key className="mr-2 h-4 w-4" />
                    Change Password
                </Link>
            </DropdownMenuItem>

            <DropdownMenuSeparator />

            <DropdownMenuItem
              variant="destructive"
              onClick={handleLogout}
              className="cursor-pointer"
            >
                <LogOut className="mr-2 h-4 w-4" />
                Logout
            </DropdownMenuItem>
        </DropdownMenuContent>
    </DropdownMenu>
  )
}

export default UserDropdown
