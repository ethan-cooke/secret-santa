
import { createClient } from "@/lib/supabase/server";

import { Suspense } from "react";

async function UserData() {

  const supabase = await createClient();

  const { data: user } = await supabase.from("User").select();

  return <pre>{JSON.stringify(user, null, 2)}</pre>;

}

export default function GetUserData() {

  return (

    <Suspense fallback={<div>Loading Users...</div>}>

      <UserData/>

    </Suspense>

  );

}