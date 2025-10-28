import LayananItem from "./LayananItem";

function Pelayanan() {
  return (
    <section className="flex flex-col items-center h-screen">
      <div className="bg-yellow-300 mt-10 w-screen flex flex-col items-center h-full">
        <h1 className="text-5xl bold font-semibold text-black">LAYANAN KAMI</h1>
        <div className="bg-white w-5xl h-[500px] mt-8 flex justify-around items-center overflow-x-auto gap-8">
          <LayananItem />
          <LayananItem />
          <LayananItem />
          <LayananItem />
          <LayananItem />
          <LayananItem />
        </div>
      </div>
    </section>
  );
}

export default Pelayanan;
