import { auth } from "@/auth";

async function page() {
  const session = await auth();
  return (
    <>
      {session ? (
        <h1>Welcome {session?.user?.name}</h1>
      ) : (
        <h1>Please log in</h1>
      )}
    </>
  );
}

export default page;
