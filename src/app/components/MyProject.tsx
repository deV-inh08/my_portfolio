import React from 'react'
import Image from 'next/image'
import { CardBody, CardContainer, CardItem } from '@/app/components/3d-card'

const MyProject = () => {
    const objectData = [
        {
            tags: ['React', 'Node', 'AWS', 'PostgreSQL'],
            title: 'Exclusive Ecommerce ',
            description: 'Build an eCommerce system using React, TypeScript, and Node.js. Deployed the application infrastructure to AWS ',

            github: 'https://github.com/deV-inh08/Ecommerce_CC',
            image: '/og/ecommerce.png'
        },
        {
            tags: ['ASP .NET', 'Next', 'Azure', 'SQL Server'],
            title: 'Manage Restaurant',
            description: 'Develop a restaurant management system with ordering and reservation features using .NET and Next.js .',

            github: 'https://github.com/deV-inh08/Fullstack-RestaurantQR',
            image: '/og/restaurant.png'
        },
        {
            tags: ['Next', 'Tailwind', 'NurUI'],
            title: 'My Portfolio',
            description: 'A personal portfolio showcasing my full-stack projects, built with Next.js and styled using NurUI for a clean, responsive design.',

            github: 'https://github.com/deV-inh08/my_portfolio',
            image: '/og/portfolio.png'
        }
    ]

    return (
        <section id="myproject" className="relative overflow-hidden p-6 py-16 bg-black text-white">
            <div className="container max-w-6xl mx-auto">
                <div className="mb-8 max-w-2xl">
                    <span className="inline-flex rounded-full border border-yellow-500/40 bg-[rgba(217,166,46,0.08)] px-3 py-1 text-xs font-semibold uppercase tracking-[0.35em] text-yellow-400">
                        My Projects
                    </span>
                    <h2 className="mt-5 text-3xl md:text-4xl font-bold tracking-tight">
                        Personal projects driving my daily growth as a software engineer.
                    </h2>
                </div>

                <div className="grid grid-cols-1 gap-y-6 md:grid-cols-3 md:gap-6">
                    {objectData.map((item, index) => (
                        <CardContainer key={index} className="inter-var w-full h-full" containerClassName="h-full py-0">
                            <CardBody className="relative group/card flex h-full w-full flex-col rounded-xl border border-zinc-800 bg-zinc-950 p-6 hover:shadow-2xl hover:shadow-yellow-500/[0.06]">
                                <CardItem translateZ="100" className="w-full">
                                    <Image
                                        src={item.image}
                                        height={400}
                                        width={640}
                                        className="aspect-video w-full rounded-xl border border-zinc-800 object-cover group-hover/card:shadow-xl"
                                        alt={item.title}
                                    />
                                </CardItem>

                                <CardItem translateZ="50" as="h4" className="text-xl font-semibold text-white mt-3">
                                    {item.title}
                                </CardItem>
                                <CardItem as="p" translateZ="60" className="text-sm text-zinc-400 mt-3">
                                    {item.description}
                                </CardItem>
                                <CardItem translateZ="40" className="mt-4 flex flex-wrap gap-2 w-full">
                                    {item.tags.map((t, i) => (
                                        <span key={i} className="text-xs px-3 py-1 rounded-full border border-yellow-500/40 text-zinc-400">{t}</span>
                                    ))}
                                </CardItem>
                                <div className="flex justify-between items-center mt-auto pt-6">

                                    <CardItem
                                        translateZ={20}
                                        as="a"
                                        href={item.github}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white text-black text-xs font-bold"
                                    >
                                        <span className="relative flex h-2 w-2">
                                            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-500 opacity-75" />
                                            <span className="relative inline-flex h-2 w-2 rounded-full bg-red-500" />
                                        </span>
                                        Live demo
                                    </CardItem>
                                </div>
                            </CardBody>
                        </CardContainer>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default MyProject
