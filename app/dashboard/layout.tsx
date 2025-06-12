import type React from "react"
import { DashboardNav } from "@/components/dashboard-nav"
import { UserNav } from "@/components/user-nav"
import Image from "next/image"
import Link from "next/link"

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center justify-between">
          <div className="flex items-center gap-2">
            <Link href="/">
              <div className="flex items-center gap-2">
                <Image src="/logo.png" alt="FSQ Mastery Logo" className="h-8 w-8" width={32} height={32} />
                <span className="text-xl font-bold">FSQ Mastery</span>
              </div>
            </Link>
          </div>
          <UserNav />
        </div>
      </header>
      <div className="flex flex-1">
        <aside className="w-64 shrink-0 border-r bg-sidebar-background">
          <DashboardNav />
        </aside>
        <main className="flex-1 p-6 w-full">{children}</main>
      </div>
    </div>
  )
}
