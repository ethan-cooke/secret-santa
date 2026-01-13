
import GetUserData from "@/components/Supabase";

export default function Home() {
  return (
    <main>
      <div className="bg-gray-900 text-white min-h-screen flex flex-col items-center justify-start pt-8">
        <h1 className="text-4xl">Secret Santa</h1>
        <GetUserData />
      </div>
    </main>
  );
}