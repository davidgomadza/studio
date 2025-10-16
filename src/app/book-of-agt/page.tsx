import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { AGT_BENEFITS, AGT_SOURCES_OF_INCOME } from '@/lib/agt-data';

export default function BookOfAgtPage() {
  return (
    <div className="container mx-auto px-4 py-12 md:py-20">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-6xl font-headline text-primary text-center mb-4">
          The AGT: Book of Live-On-Earth Forever
        </h1>
        <p className="text-lg text-muted-foreground text-center mb-12">
          Advanced Genetic-Synthesis Technology (AGT) is the key to living on Earth forever without dying. Extend your life from one year up to 8000 years and more.
        </p>

        <div className="space-y-8">
          <section>
            <h2 className="text-2xl font-bold mb-4 text-primary-foreground">How to Get The AGT</h2>
            <p className="text-foreground/80">
              Buy Global Transaction Payment Solution (GTPS) then claim the AGT. The number of GTPS you have determines the number of years added to your life, from 1 year up to 8000 years. With enough GTPS to claim 8000 AGT, you can remove death completely.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4 text-primary-foreground">Benefits of the AGT</h2>
            <Accordion type="single" collapsible className="w-full">
              {AGT_BENEFITS.map((benefit, index) => (
                <AccordionItem value={`item-${index}`} key={index}>
                  <AccordionTrigger className="text-lg">{benefit.title}</AccordionTrigger>
                  <AccordionContent className="text-base text-foreground/80">
                    {benefit.description}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </section>
          
          <section>
            <h2 className="text-2xl font-bold mb-4 text-primary-foreground">Sources of Income, Wealth, and Happiness</h2>
             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {AGT_SOURCES_OF_INCOME.map((source, index) => (
                    <div key={index} className="p-4 border rounded-lg bg-card text-card-foreground">
                        <h3 className="font-bold text-lg">{source.name}</h3>
                        <p className="text-sm text-muted-foreground">{source.description}</p>
                    </div>
                ))}
             </div>
          </section>
        </div>
      </div>
    </div>
  );
}
