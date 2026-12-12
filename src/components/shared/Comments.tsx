"use client";

import GiscusComments from "@giscus/react";
import { useEffect, useState } from "react";

interface CommentsProps {
  term: string;
  className?: string;
}

const GISCUS_REPO = process.env.NEXT_PUBLIC_GISCUS_REPO;
const GISCUS_REPO_ID = process.env.NEXT_PUBLIC_GISCUS_REPO_ID;
const GISCUS_CATEGORY = process.env.NEXT_PUBLIC_GISCUS_CATEGORY;
const GISCUS_CATEGORY_ID = process.env.NEXT_PUBLIC_GISCUS_CATEGORY_ID;

export function Comments({ term, className }: CommentsProps) {
  // Giscus loads the theme stylesheet by absolute URL, so build it from the page's own origin
  // (works on localhost and on the deployed site alike). Until then the stock light theme shows.
  const [theme, setTheme] = useState("light");
  useEffect(() => {
    setTheme(`${window.location.origin}/giscus-transparent.css`);
  }, []);

  // Without the four NEXT_PUBLIC_GISCUS_* variables (see .env.example) the widget cannot load,
  // so say how to reach me instead of leaving the discussion slot empty.
  if (!GISCUS_REPO || !GISCUS_REPO_ID || !GISCUS_CATEGORY || !GISCUS_CATEGORY_ID) {
    return (
      <div className={className}>
        <h2 className="mb-3 font-serif text-[1.6rem] font-normal text-ink">Discussion</h2>
        <p className="m-0 border border-dashed border-[#8a857a] p-[1.4rem] text-[0.98rem] text-ink-3">
          Comments are not switched on here. Disagreements and corrections are welcome by email.
        </p>
      </div>
    );
  }

  return (
    <div className={className}>
      <h2 className="mb-3 font-serif text-[1.6rem] font-normal text-ink">Discussion</h2>
      <GiscusComments
        repo={GISCUS_REPO as `${string}/${string}`}
        repoId={GISCUS_REPO_ID}
        category={GISCUS_CATEGORY}
        categoryId={GISCUS_CATEGORY_ID}
        mapping="specific"
        term={term}
        reactionsEnabled="1"
        emitMetadata="0"
        inputPosition="top"
        theme={theme}
        lang="en"
        loading="lazy"
      />
    </div>
  );
}
