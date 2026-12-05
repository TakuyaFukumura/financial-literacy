export type LearningConceptDiagramProps = {
    readonly title: string;
    readonly description: string;
    readonly layout: 'comparison' | 'flow' | 'steps';
    readonly items: readonly {
        label: string;
        detail: string;
    }[];
};

export default function LearningConceptDiagram({
                                                    title,
                                                    description,
                                                    layout,
                                                    items,
                                                }: LearningConceptDiagramProps) {
    const itemClassName = 'rounded-xl border border-emerald-200 bg-emerald-50 p-4 dark:border-emerald-900 dark:bg-emerald-950/40';

    return (
        <figure
            aria-labelledby="learning-concept-diagram-title"
            className="my-8 rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-700 dark:bg-gray-800 sm:p-7"
        >
            <h2 id="learning-concept-diagram-title" className="text-xl font-bold text-gray-900 dark:text-white">
                {title}
            </h2>
            <p className="mt-2 text-sm leading-6 text-gray-600 dark:text-gray-300">
                {description}
            </p>

            {layout === 'comparison' ? (
                <ul
                    className={`mt-5 grid gap-3 ${items.length > 2 ? 'sm:grid-cols-3' : 'sm:grid-cols-2'}`}
                >
                    {items.map((item) => (
                        <li key={item.label} className={itemClassName}>
                            <h3 className="font-bold text-gray-900 dark:text-white">{item.label}</h3>
                            <p className="mt-2 text-sm leading-6 text-gray-700 dark:text-gray-300">
                                {item.detail}
                            </p>
                        </li>
                    ))}
                </ul>
            ) : (
                <ol className={`mt-5 grid gap-3 ${layout === 'flow' ? 'md:grid-flow-col md:auto-cols-fr' : ''}`}>
                    {items.map((item, index) => (
                        <li key={item.label} className={layout === 'flow' ? 'flex items-center gap-3' : ''}>
                            <div className={itemClassName + (layout === 'flow' ? ' min-w-0 flex-1' : '')}>
                                {layout === 'steps' && (
                                    <p className="text-xs font-bold uppercase tracking-wide text-emerald-800 dark:text-emerald-300">
                                        確認 {index + 1}
                                    </p>
                                )}
                                <h3 className={`font-bold text-gray-900 dark:text-white ${layout === 'steps' ? 'mt-1' : ''}`}>
                                    {item.label}
                                </h3>
                                <p className="mt-2 text-sm leading-6 text-gray-700 dark:text-gray-300">
                                    {item.detail}
                                </p>
                            </div>
                            {layout === 'flow' && index < items.length - 1 && (
                                <span
                                    aria-hidden="true"
                                    className="shrink-0 text-xl text-emerald-700 dark:text-emerald-400 md:-rotate-90"
                                >
                                    ↓
                                </span>
                            )}
                        </li>
                    ))}
                </ol>
            )}
        </figure>
    );
}
