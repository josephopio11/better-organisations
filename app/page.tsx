import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        <div>
          <Card className="max-w-sm">
            <CardHeader>
              <CardTitle>Project Overview</CardTitle>
              <CardDescription>
                Track progress and recent activity for your Next.js app.
              </CardDescription>
            </CardHeader>
            <CardContent>
              Your design system is ready. Start building your next component.
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
