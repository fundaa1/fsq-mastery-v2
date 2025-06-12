import Link from "next/link"
import Image from "next/image"

export function Footer() {
  return (
    <footer className="w-full border-t bg-background py-6">
      <div className="container flex flex-col items-center justify-between gap-4 md:flex-row">
        <div className="flex items-center gap-2">
          <Image src="/logo.png" alt="FSQ Mastery Logo" className="h-6 w-6" width={24} height={24} />
          <span className="text-lg font-semibold">FSQ Mastery</span>
        </div>
        <p className="text-center text-sm text-gray-500 dark:text-gray-400">
          © {new Date().getFullYear()} FSQ Mastery. All rights reserved.
        </p>
        <div className="flex gap-4">
          <Link href="/terms" className="text-sm text-gray-500 underline underline-offset-4 dark:text-gray-400">
            Terms
          </Link>
          <Link href="/privacy" className="text-sm text-gray-500 underline underline-offset-4 dark:text-gray-400">
            Privacy
          </Link>
        </div>
      </div>
    </footer>
  )
}
