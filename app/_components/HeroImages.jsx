const { default: Image } = require("next/image");

const images = [
  "/images1.jpg",
  "/images2.jpg",
  "/images3.jpg",
  "/images4.jpg",
  "/images5.jpg",
];

function HeroImages() {
  return (
    <section className="overflow-x-auto w-full">
      <div className="flex gap-9">
        {images.map((image, i) => (
          <div className="relative w-[1300px] h-[554px] shrink-0" key={i}>
            <Image src={image} alt={image} fill />
          </div>
        ))}
      </div>
    </section>
  );
}

export default HeroImages;
