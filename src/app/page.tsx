import { MyStack } from '@/app/components/MyStack'
import GradientHero from "@/app/components/gradient-hero";
import Experience from '@/app/components/Experience'
import MyProject from '@/app/components/MyProject'
import SplashCursorDemo from "@/app/components/splashCursor";
import SmoothScrollProvider from '@/app/components/SmoothScrollProvider'

export default function Home() {
  return (
    <>
      <SplashCursorDemo />
      <SmoothScrollProvider>
        <GradientHero />
        <MyStack />
        <Experience />
        <MyProject />
      </SmoothScrollProvider>
    </>
  );
}
