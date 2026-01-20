import Image from "next/image";
import Link from "next/link";
import Input from "@/components/Input";

import AuthForm from "@/components/AuthForm";
import ROUTES from "@/routes";

export default function Page() {
  return (
    <div className="min-h-screen w-full text-white">
      <div className="mx-auto grid min-h-screen w-full grid-cols-1 lg:grid-cols-2">
        {/* LEFT SIDE */}
        <div className="flex items-center justify-center bg-gradient-to-b from-[#0B1A3A] to-[#081533] px-6 py-12 sm:px-10 lg:px-14 lg:py-0">
          <div className="w-full max-w-xl space-y-6 sm:space-y-8">
            <div className="flex items-center gap-4 sm:gap-6">
              <div className="rounded-md bg-white/5 p-2.5 sm:p-3 ring-1 ring-white/10">
                <Link href={ROUTES.HOME}>
                  <Image
                    src="/logo1.png"
                    width={52}
                    height={52}
                    alt="Tempest Forum Logo"
                    className="h-10 w-10 sm:h-[52px] sm:w-[52px]"
                  />
                </Link>
              </div>

              <h1 className="font-semibold tracking-tight text-3xl sm:text-4xl xl:text-6xl">
                <span className="text-accent">Tempest</span> Forum
              </h1>
            </div>

            <p className="max-w-lg text-sm sm:text-[15px] leading-6 sm:leading-7 text-white/75">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Modi,
              exercitationem esse veritatis in et repudiandae dolorem, labore
              ipsum incidunt blanditiis laboriosam optio, repellendus delectus
              suscipit minus numquam cupiditate illum quibusdam?
            </p>

            <Link
              href={ROUTES.LOGIN}
              className="w-full sm:max-w-lg rounded-md border border-accent/80 px-4 py-3 text-sm font-medium text-white/90 hover:bg-accent hover:text-surface transition-colors inline-block text-center"
            >
              Login account ?
            </Link>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="flex items-center justify-center bg-gradient-to-b from-[#05081A] to-[#030614] px-6 py-12 sm:px-10 lg:px-14 lg:py-0">
          <div className="w-full max-w-md">
            <h3 className="mb-6 sm:mb-8 text-center text-base sm:text-lg font-semibold text-white/90">
              Sign up to <span className="text-accent">Tempest Forum</span>
            </h3>

            <div className="space-y-5 sm:space-y-6">
              <div className="space-y-2">
                <Input type="Name" label="Name" placeholder="enter your name" />
              </div>
              <div className="space-y-2">
                <Input
                  type="Username"
                  label="Username"
                  placeholder="enter your username"
                />
              </div>

              <div className="space-y-2">
                <Input
                  type="email"
                  label="Email Address"
                  placeholder="enter your email"
                />
              </div>

              <div className="space-y-2">
                <Input
                  label="Password"
                  type="password"
                  placeholder="enter your password"
                />
              </div>

              <button className="w-full rounded-md bg-accent px-4 py-3 text-sm font-semibold text-surface hover:opacity-90 transition">
                Register
              </button>
              <AuthForm />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
