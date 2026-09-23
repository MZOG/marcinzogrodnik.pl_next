import Image from "next/image";

export function Header() {
  return (
    <header className="z-50">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-center px-6">
        <a href="/" aria-label="Marcin Zogrodnik">
          <Image
            src="/mz-logo.svg"
            alt="Marcin Zogrodnik"
            width={42}
            height={42}
            priority
          />
        </a>
      </div>
    </header>
  );
}
