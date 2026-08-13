import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-4 text-center">
      <p className="text-sm text-muted-foreground">404</p>
      <h1 className="mt-2 text-3xl font-semibold tracking-tight">This page is not in the programme.</h1>
      <Button className="mt-6" nativeButton={false} render={<Link href="/" />}>
        Back to the festival
      </Button>
    </div>
  );
}
