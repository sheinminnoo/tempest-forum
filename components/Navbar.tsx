import Image from "next/image";
import Input from "./Input";
import ROUTES from "@/routes";
import Link from "next/dist/client/link";

function Navbar() {
  return (
    <nav className="flex items-center justify-between p-4 shadow-md">
      <div className="flex items-center space-x-4">
        <div className="relative h-15 w-15 overflow-hidden rounded-full">
          <Link href={ROUTES.HOME}>
            <Image
              src="/logo1.png"
              alt="Tempest Forum Logo"
              fill
              className="object-cover"
              priority
            />
          </Link>
        </div>

        <h1 className="text-xl font-bold">
          <span className="text-accent">Tempest</span> Forum
        </h1>
      </div>

      <div className="w-150 max-w-full px-4">
        <Input placeholder="Search..." />
      </div>

      <div className="flex items-center space-x-3">
        <button
          className="transition-opacity hover:opacity-80"
          aria-label="User Profile"
        >
          <div className="relative h-11.25 w-11.25 overflow-hidden rounded-full border-2 border-accent">
            <Image
              src="/profile.png"
              alt="User Profile"
              fill
              className="object-cover"
            />
          </div>
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
