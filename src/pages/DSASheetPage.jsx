import { useState } from "react";
import { DATA } from "../data";
import { useSolvedProblems } from "../hooks/useSolvedProblems";
import {
  HeroBanner,
  ProgressCard,
  TipCards,
  FilterBar,
  CategoryAccordion,
  PatternGrid,
  StudyPath,
  Footer,
} from "../components";

export default function DSASheetPage() {
  const {
    solved,
    solvedCount,
    totalCount,
    progressPercent,
    toggleProblem,
    resetProgress,
  } = useSolvedProblems();

  const [filter, setFilter] = useState("all");

  return (
    <>
      <main className="app-main">
        <HeroBanner />

        <ProgressCard
          solvedCount={solvedCount}
          totalCount={totalCount}
          progressPercent={progressPercent}
          onReset={resetProgress}
        />

        <TipCards />

        <FilterBar filter={filter} onFilterChange={setFilter} />

        <section className="categories-section" id="categories-section">
          {DATA.map((category, idx) => (
            <CategoryAccordion
              key={category.title}
              category={category}
              categoryIndex={idx}
              solved={solved}
              filter={filter}
              onToggleProblem={toggleProblem}
              defaultOpen={idx === 0}
            />
          ))}
        </section>

        <PatternGrid />
        <StudyPath />
      </main>

      <Footer />
    </>
  );
}
