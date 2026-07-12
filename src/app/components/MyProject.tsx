import React from 'react'

const MyProject = () => {
    const objectData = [
        {
            tags: ['React', 'Node', 'Mongo', 'GCP'],
            title: 'Ecommerce',
            description: 'Build an eCommerce system using React, TypeScript, and Node.js. Deploy with GCP Platform',
            metricLabel: 'Users',
            metricValue: '1.2k',
            github: 'https://github.com/deV-inh08/Ecommerce_CC'
        },
        {
            tags: ['Next', 'Fastify', 'AWS', 'Prisma'],
            title: 'Manage Restaurant',
            description: 'Develop a restaurant management system with ordering and reservation features using Next.js and Fastify.',
            metricLabel: 'Orders',
            metricValue: '320',
            github: 'https://github.com/deV-inh08/Restaurant-client'
        },
        {
            tags: ['Next', 'Tailwind', 'NurUI'],
            title: 'My Portfolio',
            description: 'A personal portfolio showcasing my full-stack projects, built with Next.js and styled using NurUI for a clean, responsive design.',
            metricLabel: 'Visits',
            metricValue: '4.5k',
            github: 'https://github.com/deV-inh08/my_portfolio'
        }
    ]

    return (
        <section id="myproject" className="relative overflow-hidden p-6 py-16 bg-black text-white">
            <div className="container max-w-6xl mx-auto">
                <div className="mb-10 max-w-2xl">
                    <span className="inline-flex rounded-full border border-yellow-500/40 bg-[rgba(217,166,46,0.08)] px-3 py-1 text-xs font-semibold uppercase tracking-[0.35em] text-yellow-400">
                        Selected Projects
                    </span>
                    <h2 className="mt-5 text-3xl md:text-4xl font-bold tracking-tight">
                        Projects with clear outcomes and measurable impact.
                    </h2>
                </div>

                <div className="space-y-4 divide-y divide-zinc-800" style={{ borderColor: '#3f3f46' }}>
                    {objectData.map((item, index) => (
                        <a key={index} href={item.github} target="_blank" rel="noreferrer" className="group block py-8 transition-colors hover:bg-[rgba(217,166,46,0.04)]">
                            <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
                                <div className="flex-1 min-w-0">
                                    <div className="text-xs text-zinc-400 mb-3">P.{String(index + 1).padStart(2, '0')}</div>
                                    <h4 className="text-2xl font-semibold text-white">{item.title}</h4>
                                    <p className="text-sm text-zinc-400 mt-3 max-w-2xl">{item.description}</p>
                                    <div className="mt-4 flex flex-wrap gap-2">
                                        {item.tags.map((t, i) => (
                                            <span key={i} className="text-xs px-3 py-1 rounded-full border border-yellow-500/40 text-zinc-400">{t}</span>
                                        ))}
                                    </div>
                                </div>
                                <div className="shrink-0 text-right md:text-left">
                                    <div className="text-xs uppercase tracking-[0.24em] text-zinc-400">{item.metricLabel}</div>
                                    <div className="text-3xl font-bold text-white">{item.metricValue}</div>
                                </div>
                            </div>
                        </a>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default MyProject
