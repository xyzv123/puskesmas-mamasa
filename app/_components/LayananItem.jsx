import Image from "next/image";
import Link from "next/link";

function LayananItem() {
  return (
    <div className="bg-emerald-500 h-full w-80 flex flex-col shrink-0">
      <div className="relative h-40">
        <Image src="/fish.jpg" alt="fish" fill />
      </div>
      <div>
        <h1 className="text-lg bold font-medium py-2">Persalinan</h1>
        <p>
          Lorem Ipsum is simply dummy text of the printing and typesetting
          industry. Lorem Ipsum has been the industry's standard dummy text ever
          since the 1500s, when an unknown printer took a galley of type and
          scrambled it to make a type specimen book. It has survived not only
          five centuries, but also the leap into electronic typesetting,
          remaining essentially unchanged.
        </p>
      </div>
      <div className="pt-5 pl-2">
        <Link href="/" className="font-medium">
          READ MORE &gt;
        </Link>
      </div>
    </div>
  );
}

export default LayananItem;
