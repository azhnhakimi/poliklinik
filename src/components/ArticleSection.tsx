import { useRef } from "react";
import ArticleCard from "./ArticleCard";

const ArticleSection = () => {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const scrollAmount = 300; // how much to scroll per click
      scrollRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  return (
    <section className="bg-[var(--background-color)] py-16 px-20 flex flex-col justify-center items-center gap-12 overflow-hidden">
      {/* Header */}
      <div className="flex justify-center items-center w-fit py-1 px-9 border-2 border-[var(--primary-color)] rounded-3xl gap-2">
        <img src="/star-primary.svg" alt="star" />
        <p className="text-[var(--primary-color)]">Article</p>
      </div>

      {/* Slider with arrows */}
      <div className="relative w-full flex items-center">
        {/* Left arrow */}
        <button
          onClick={() => scroll("left")}
          className="absolute left-0 z-10 p-3 bg-[var(--primary-color)] text-white rounded-full hover:opacity-80 transition"
        >
          ◀
        </button>

        {/* Cards container */}
        <div
          ref={scrollRef}
          className="flex gap-10 overflow-x-hidden scrollbar-hide scroll-smooth px-12 py-6"
        >
          <ArticleCard />
          <ArticleCard />
          <ArticleCard />
          <ArticleCard />
          <ArticleCard />
          <ArticleCard />
          <ArticleCard />
          <ArticleCard />
          <ArticleCard />
          <ArticleCard />
          <ArticleCard />
          <ArticleCard />
          <ArticleCard />
        </div>

        {/* Right arrow */}
        <button
          onClick={() => scroll("right")}
          className="absolute right-0 z-10 p-3 bg-[var(--primary-color)] text-white rounded-full hover:opacity-80 transition"
        >
          ▶
        </button>
      </div>
    </section>
  );
};

export default ArticleSection;
