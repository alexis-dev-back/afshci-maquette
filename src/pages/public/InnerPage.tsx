import type { ReactNode } from "react";
import { Seo } from "@/components/public/Seo";

export function InnerPage({
  title,
  intro,
  children,
}: {
  title: string;
  intro: string;
  children?: ReactNode;
}) {
  return (
    <div className="bg-[#F7F4F8]">
      <Seo title={title} description={intro} />
      <section className="bg-[#6B2189] py-12 text-white">
        <div className="mx-auto max-w-[1240px] px-4 lg:px-6">
          <h1 className="text-3xl font-extrabold tracking-tight">{title}</h1>
          <p className="mt-3 max-w-2xl text-[15px] leading-7 text-white/85">{intro}</p>
        </div>
      </section>
      <section className="mx-auto max-w-[1240px] px-4 py-12 lg:px-6">{children}</section>
    </div>
  );
}
