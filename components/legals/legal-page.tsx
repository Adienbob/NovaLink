import { Locale } from "@/app/lib/types/general-types";

export interface LegalSection {
   title: string;
   paragraphs?: string[];
   list?: string[];
}

export interface LegalContent {
   title: string;
   updated: string;
   intro: string;
   sections: LegalSection[];
}

export function LegalPage({
   locale,
   content,
}: {
   locale: Locale;
   content: LegalContent;
}) {
   return (
      <main
         dir={locale === "ar" ? "rtl" : "ltr"}
         className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-14"
      >
         <header className="mb-10 space-y-3 border-b border-border pb-6">
         <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            {content.title}
         </h1>
         <p className="text-sm text-muted-foreground">{content.updated}</p>
         <p className="leading-7 text-muted-foreground">{content.intro}</p>
         </header>

         <div className="space-y-8">
         {content.sections.map((section, i) => (
            <section key={i} id={`section-${i + 1}`} className="space-y-3">
               <h2 className="text-xl font-semibold text-foreground">
               {i + 1}. {section.title}
               </h2>
               {section.paragraphs?.map((p, j) => (
               <p key={j} className="leading-7 text-muted-foreground">
                  {p}
               </p>
               ))}
               {section.list && (
               <ul className="list-disc space-y-1.5 ps-6 leading-7 text-muted-foreground">
                  {section.list.map((item, k) => (
                     <li key={k}>{item}</li>
                  ))}
               </ul>
               )}
            </section>
         ))}
         </div>
      </main>
   );
}