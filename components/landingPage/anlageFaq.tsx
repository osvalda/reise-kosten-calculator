import { cn } from "cn";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
interface FaqItem {
  id: string;
  question: string;
  answer: string;
  className?: string;
}

interface AnlageFaqProps {
  heading?: string;
  items?: FaqItem[];
  className?: string;
}

const AnlageFaq = ({
  heading = "Frequently asked questions",
  items = [
    {
      id: "faq-1",
      question: "What is AnlagePro?",
      answer:
        "AnlagePro is a travel cost management tool that helps you collect and calculate your travel expenses efficiently.",
    },
    {
      id: "faq-2",
      question: "What are the supported export formats?",
      answer:
        "AnlagePro supports exporting your travel expense data in various formats for easy sharing and reporting. The supported formats include CSV, PDF, and Excel.",
    },
    {
      id: "faq-3",
      question: "What purposes does AnlagePro serve?",
      answer:
        "AnlagePro serves the purpose of helping users manage their travel expenses efficiently by providing tools for collection, calculation, and reporting.",
    },
    {
      id: "faq-4",
      question: "What are the benefits of using AnlagePro?",
      answer:
        "Using AnlagePro provides several benefits, including streamlined expense tracking, accurate calculations, and the ability to generate detailed reports for better financial management during travel.",
    },
  ],
  className,
}: AnlageFaqProps) => {
  return (
    <section className={cn("py-32", className)}>
      <div className="container mx-auto">
        <div className="mx-auto max-w-5xl">
          <h1 className="mb-4 text-3xl font-semibold md:mb-11 md:text-5xl p-2 md:p-0">
            {heading}
          </h1>
          <Accordion type="single" collapsible className="p-2 md:p-0">
            {items.map((item, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger className="font-semibold hover:no-underline">
                  {item.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  {item.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
};

export { AnlageFaq };
