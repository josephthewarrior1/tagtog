import Image from "next/image";

type BrandLogoProps = {
  className?: string;
  alt?: string;
  eager?: boolean;
};

export function BrandLogo({ className, alt = "TAGTOG", eager = false }: BrandLogoProps) {
  return (
    <Image
      src="/brand/tagtog-wordmark.svg?v=3"
      width={600}
      height={244}
      alt={alt}
      className={className}
      loading={eager ? "eager" : "lazy"}
      unoptimized
    />
  );
}
