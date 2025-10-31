import Article from "./_components/Article";
import DataDisplay from "./_components/DataDisplay";
import HeroImages from "./_components/HeroImages";
import Pelayanan from "./_components/Pelayanan";

export default function Home() {
  return (
    <div>
      <HeroImages />
      <Pelayanan />
      <DataDisplay />
      <Article />
    </div>
  );
}
