import Image from "next/image";
import { Bee, Hive, HoneyPot, Jar, Smoker, Veil } from "@/components/illustrations";

/**
 * Product imagery, real photography when available, otherwise a
 * placeholder illustration keyed to the product type.
 */
export default function ProductImage({
  image,
  photo,
  alt = "",
  className = "",
}: {
  image: "hive" | "veil" | "smoker" | "jar" | "pot" | "bee";
  photo?: string;
  alt?: string;
  className?: string;
}) {
  if (photo) {
    return (
      <div className={`flex items-center justify-center bg-white p-3 sm:p-6 ${className}`}>
        <Image
          src={photo}
          alt={alt}
          width={1000}
          height={1000}
          className="h-full w-full object-contain"
        />
      </div>
    );
  }
  const map = {
    hive: <Hive className="h-full w-full" />,
    veil: <Veil className="h-full w-full" />,
    smoker: <Smoker className="h-full w-full" />,
    jar: <Jar className="h-full w-full" />,
    pot: <HoneyPot className="h-full w-full" />,
    bee: <Bee className="h-full w-full" />,
  };
  return (
    <div
      aria-hidden
      className={`honeycomb-bg flex items-center justify-center bg-butter-soft p-3 sm:p-6 ${className}`}
    >
      <div className="h-full max-h-44 w-full">{map[image]}</div>
    </div>
  );
}
