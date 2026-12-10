interface SectionPageProps {
    title: string;
    description: string;
}

export function SectionPage({ title, description }: SectionPageProps) {
    return (
        <section>
            <h1 className="text-2xl font-bold text-slate-800 dark:text-slate-100">{title}</h1>
            <p className="mt-1 text-slate-600 dark:text-slate-400">{description}</p>
            <div className="mt-6 rounded-lg border border-dashed border-slate-300 bg-white p-8 text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-400">
                This page is ready for your implementation.
            </div>
        </section>
    );
}
