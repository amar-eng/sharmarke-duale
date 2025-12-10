import Image from "next/image";


export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-white">
      <main className="flex w-full max-w-2xl flex-col items-center gap-6 p-8 text-center">
        <div className="text-emerald-950 text-bold text-2xl">Therapy Redefined Counseling Services</div>
        <div className="uc-fade-up uc-logo-pulse rounded-full p-2">
          <Image
            src="/logo/logo.png"
            alt="Logo"
            width={160}
            height={160}
            priority
          />
        </div>

        <h1 className="text-4xl font-extrabold text-zinc-900">
          We&rsquo;re Building Something Great
        </h1>

        <p className="max-w-lg text-lg leading-7 text-zinc-600">
          This site is currently under construction. Thanks for your patience—check
          back soon or get in touch if you need immediate help.
        </p>

        <div className="w-full max-w-md rounded-lg border border-emerald-700 p-4 text-left flex flex-col justify-center items-center">
          <h3 className="text-lg font-semibold text-zinc-900">Sharmarke Dualeh</h3>
          <p className="text-sm text-zinc-600">Lead Psychotherapist RP</p>
          <p className="mt-2 text-sm text-zinc-700">Toronto, CA</p>
          <p className="mt-2 text-sm">
            <a href="mailto:Therapyredefinedservices@gmail.com" className="text-zinc-800 underline">Therapyredefinedservices@gmail.com</a>
          </p>
          <p className="text-sm">
            <a href="tel:+16472082069" className="text-zinc-800 underline">647-208-2069</a>
          </p>
        </div>


        <footer className="mt-6 text-sm text-zinc-500">
          © {new Date().getFullYear()} Sharmarke Duale. All rights reserved.
        </footer>
      </main>
    </div>
  );
}
