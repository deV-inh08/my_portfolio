'use client'
import React from 'react'
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ScrollSmoother } from 'gsap/ScrollSmoother'
import gsap from 'gsap';

gsap.registerPlugin(ScrollSmoother, ScrollTrigger, useGSAP)

const SmoothScrollProvider = ({ children }: { children: React.ReactNode }) => {
    useGSAP(() => {
        const mm = gsap.matchMedia()

        mm.add('(min-width: 768px)', () => {
            const smoother = ScrollSmoother.create({
                wrapper: '#smooth-wrapper',
                content: '#smooth-content',
                smooth: 1,
                effects: false
            })

            return () => smoother.kill()
        })

        return () => mm.revert()
    })

    return (
        <div id='smooth-wrapper'>
            <div className='relative' id='smooth-content'>
                {children}
            </div>
        </div>
    )
}

export default SmoothScrollProvider
