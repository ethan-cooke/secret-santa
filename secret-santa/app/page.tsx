
import GetUserData from "@/components/Supabase";
import LoginButton from "@/components/LoginButton";
import LoginInterface from "@/components/LoginInerface";

export default function Home() {
  return (
    <main>
      <div className="bg-gray-900 text-white min-h-screen flex flex-col items-center justify-center">
        <h1 className="text-6xl pb-8">Secret Santa</h1>
        <LoginInterface />
      </div>
    </main>
  );
}