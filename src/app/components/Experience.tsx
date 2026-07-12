import React from 'react'

const Experience = () => {
    const experiences = [
        {
            period: '2024 — Present',
            company: 'ACME Corp',
            role: 'Software Engineer',
            focus: 'React · Next.js · Node.js',
            description:
                'Led new features for customer-facing platforms with a focus on performance, accessibility, and clean architecture. Partnered with product and design to ship polished experiences on a weekly cadence.',
        },
        {
            period: '2022 — 2024',
            company: 'XYZ Labs',
            role: 'Full-stack Intern',
            focus: 'API design · automation · dev tooling',
            description:
                'Built internal tools and APIs that improved developer productivity. Helped standardize deployment pipelines and introduced reusable components for shared applications.',
        },
    ]

    return (
        <section id="experience" className="relative overflow-hidden p-6 py-16 bg-black text-white">
            <div className="container max-w-6xl mx-auto">
                <div className="mb-10 max-w-2xl">
                    <span className="inline-flex rounded-full border border-yellow-500/40 bg-[rgba(217,166,46,0.08)] px-3 py-1 text-xs font-semibold uppercase tracking-[0.35em] text-yellow-400">
                        Experience
                    </span>
                    <h2 className="mt-5 text-3xl md:text-4xl font-bold tracking-tight">
                        Career highlights shaped by impact, speed, and thoughtful engineering.
                    </h2>
                </div>

                <div className="space-y-4 divide-y divide-zinc-800" style={{ borderColor: '#3f3f46' }}>
                    {experiences.map((item, idx) => (
                        <div key={idx} className="group relative overflow-hidden rounded-[2rem] border border-zinc-700 bg-black p-8 transition-colors duration-300">
                            <div
                                className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                                style={{
                                    background:
                                        'radial-gradient(circle at 85% 15%, rgba(234,179,8,0.18), transparent 60%)',
                                }}
                            />
                            <div className="relative z-10 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
                                <div className="flex-1 min-w-0">
                                    <div className="text-xs uppercase tracking-[0.3em] text-zinc-400 mb-3">{item.period}</div>
                                    <h3 className="text-2xl font-semibold text-white">{item.role}</h3>
                                    <p className="mt-2 text-sm text-zinc-400">{item.company}</p>
                                    <p className="mt-4 text-sm leading-7 text-zinc-400 max-w-2xl">{item.description}</p>
                                    <div className="mt-4 flex flex-wrap gap-2">
                                        <span className="text-xs px-3 py-1 rounded-full border border-yellow-500/40 text-zinc-400">
                                            {item.focus}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Experience
