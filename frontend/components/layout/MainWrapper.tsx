"use client";
import { usePathname } from "next/navigation";

export default function MainWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  return (
    <main className={pathname?.startsWith("/admin") ? "" : "pt-[75px]"}>
      {children}
    </main>
  );
}
