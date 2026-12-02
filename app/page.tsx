import { AnlageFaq } from "@/components/landingPage/anlageFaq"
import { AnlageHero } from "@/components/landingPage/anlageHero"
import { AnlageMobileHero } from "@/components/landingPage/anlageMobileHero"
import { AnlageNavbar } from "@/components/landingPage/anlageNavbar"
import { AnlageFooter } from "@/components/landingPage/anlageFooter"

export default function Page() {
  return (
    <div className="flex flex-col">
      <AnlageNavbar />
      <AnlageHero />
      <AnlageMobileHero />
      <AnlageFaq />
      <AnlageFooter className="bg-black" />
    </div>
  )
}
