import Image from "next/image";

export default function ParticleProfile() {
  return (
    <div className="relative h-full w-full overflow-hidden rounded-[2rem]">
      <Image
        src="/profile.jpg"
        alt="Portrait of Angelo Lantican"
        fill
        priority
        sizes="(max-width: 767px) 20rem, 32rem"
        className="object-cover object-top grayscale"
      />
    </div>
  );
}
