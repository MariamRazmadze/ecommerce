import Image from "next/image";

export default function HomePage() {
  return (
    <div className="">
      <div className="relative aspect-3/1 mb-12">
        <Image src="/kosmoCover.jpg" alt="Kosmo Cover" fill />
      </div>
    </div>
  );
}
