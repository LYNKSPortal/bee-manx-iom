import Image from "next/image";

const variants = {
  /** The beekeeper gnome on his own, for mascot moments. */
  gnome: { src: "/images/gnome.png", width: 1280, height: 1970 },
  /** The full scene: gnome, Manx flag, honey barrel, jar and flowers. */
  scene: { src: "/images/scene.png", width: 1840, height: 1652 },
} as const;

/**
 * The Bee Manx beekeeper gnome, cut out from the original
 * brand artwork. Use wherever a friendly mascot moment is wanted.
 */
export default function Mascot({
  variant = "gnome",
  className = "",
  alt = "The Bee Manx beekeeper gnome",
  priority = false,
}: {
  variant?: keyof typeof variants;
  className?: string;
  alt?: string;
  priority?: boolean;
}) {
  const v = variants[variant];
  return (
    <Image
      src={v.src}
      alt={alt}
      width={v.width}
      height={v.height}
      priority={priority}
      className={className}
    />
  );
}
