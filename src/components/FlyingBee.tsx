import Image from "next/image";

/** The little bee from the Bee Manx logo, with its dotted flight path. */
export default function FlyingBee({
  className = "",
  alt = "",
}: {
  className?: string;
  alt?: string;
}) {
  return (
    <Image
      src="/images/bee.png"
      alt={alt}
      width={230}
      height={220}
      aria-hidden={alt === ""}
      className={className}
    />
  );
}
