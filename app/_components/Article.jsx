import ArticleItem from "./ArticleItem";

function Article() {
  return (
    <section className="flex flex-col items-center h-screen">
      <div className="bg-fuchsia-400 mt-10 w-screen flex flex-col items-center h-full">
        <h1 className="text-5xl bold font-semibold text-black">Artikel</h1>
        <div className="bg-white w-5xl h-[500px] mt-8 flex justify-around items-center overflow-x-auto gap-8">
          <ArticleItem />
          <ArticleItem />
          <ArticleItem />
          <ArticleItem />
          <ArticleItem />
          <ArticleItem />
        </div>
      </div>
    </section>
  );
}

export default Article;
