import { ArrowUpRight } from "lucide-react";
import { cn } from "cn";
import Image from "next/image";

import { Button } from "@/components/ui/button";
interface AnlageHeroProps {
  heading?: string;
  subheading?: string;
  description?: string;
  image?: {
    src: string;
    alt: string;
  };
  buttons?: {
    primary?: {
      text: string;
      url: string;
    };
    secondary?: {
      text: string;
      url: string;
    };
  };
  className?: string;
}

const AnlageMobileHero = ({
  heading = "AnlagePro",
  subheading = " travel cost collector and calculator",
  description = "Conviniently collect and calculate your travel data with AnlagePro, the ultimate business travel cost management tool.",
  buttons = {
    primary: {
      text: "Get Started",
      url: "/dashboard",
    },
    secondary: {
      text: "Read the docs",
      url: "#",
    },
  },
  image = {
    src: "/main/mobile_view.jpg",
    alt: "Mobile dashboard view",
  },
  className,
}: AnlageHeroProps) => {
  return (
    <section className={cn("bg-background py-20 lg:py-32 mx-auto", className)}>
      <div className="container flex flex-col items-center gap-10 lg:my-0 lg:flex-row">
        <div className="flex flex-col gap-7 lg:w-2/3">
          <h2 className="text-5xl font-semibold text-foreground md:text-5xl lg:text-8xl p-2 md:p-0">
            <span>{heading}</span>
            <span className="text-muted-foreground">{subheading}</span>
          </h2>
          <p className="text-base text-muted-foreground md:text-lg lg:text-xl p-2 md:p-0">
            {description}
          </p>
          <div className="flex flex-wrap items-start gap-5 lg:gap-7 p-2 md:p-0">
            <Button variant="secondary" asChild>
              <a href={buttons.primary?.url}>
                <div className="flex items-center gap-2">
                  <ArrowUpRight className="size-4" />
                </div>
                <span className="pr-6 pl-4 text-sm whitespace-nowrap lg:pr-8 lg:pl-6 lg:text-base">
                  {buttons.primary?.text}
                </span>
              </a>
            </Button>
            <Button asChild variant="link" className="underline">
              <a href={buttons.secondary?.url}>{buttons.secondary?.text}</a>
            </Button>
          </div>
        </div>
        <div className="relative z-10">
          <div className="absolute top-2.5 left-1/2! h-[92%]! w-[69%]! -translate-x-[52%] overflow-hidden rounded-[35px]">
            <Image
              src={image.src}
              alt={image.alt}
              width={1000}
              height={1000}
              className="size-full object-cover object-[50%_0%]"
            />
          </div>
          <Image
            className="relative z-10"
            src="/main/phone-2.png"
            width={450}
            height={889}
            alt="iphone"
          />
        </div>
      </div>
    </section>
  );
};

export { AnlageMobileHero };
