import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { AGT_BENEFITS, AGT_SOURCES_OF_INCOME, AGT_PARTICIPATION_CONDITIONS } from '@/lib/agt-data';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { CheckCircle2 } from 'lucide-react';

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

        <div className="space-y-12">
          <section>
            <h2 className="text-3xl font-bold mb-6 text-center text-primary-foreground">How to Get The AGT</h2>
            <Card className="bg-primary/5 border-primary/20 shadow-lg">
                <CardContent className="p-6 text-center">
                    <p className="text-lg text-foreground/90">
                    Buy <Badge variant="secondary">500 GTPS</Badge> (Global Transaction Payment Solution) on the Optimism network, then use your balance to claim the AGT. The number of GTPS you hold determines the number of years added to your life, up to 8000. With enough GTPS to claim <Badge>8000 AGT</Badge>, you can remove death completely.
                    </p>
                </CardContent>
            </Card>
          </section>

          <section>
            <h2 className="text-3xl font-bold mb-6 text-center text-primary-foreground">Benefits of the AGT</h2>
            <Accordion type="single" collapsible className="w-full">
              {AGT_BENEFITS.map((benefit, index) => (
                <AccordionItem value={`item-${index}`} key={index}>
                  <AccordionTrigger className="text-xl hover:no-underline">
                    <div className="flex items-center gap-3">
                        <CheckCircle2 className="h-5 w-5 text-primary" />
                        <span>{benefit.title}</span>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="text-base text-foreground/80 pl-9">
                    {benefit.description}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </section>
          
          <section>
            <h2 className="text-3xl font-bold mb-6 text-center text-primary-foreground">Sources of Income, Wealth, and Happiness</h2>
             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {AGT_SOURCES_OF_INCOME.map((source, index) => (
                    <Card key={index} className="bg-card/80 backdrop-blur-sm">
                      <CardHeader>
                        <CardTitle className='text-xl text-primary'>{source.name}</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm text-muted-foreground">{source.description}</p>
                      </CardContent>
                    </Card>
                ))}
             </div>
          </section>

          <section>
            <h2 className="text-3xl font-bold mb-6 text-center text-primary-foreground">Participating Conditions</h2>
             <div className="space-y-4">
                {AGT_PARTICIPATION_CONDITIONS.map((condition, index) => (
                    <Card key={index} className="bg-destructive/10 border-destructive/20">
                      <CardHeader>
                        <CardTitle className='text-lg text-destructive-foreground'>{condition.title}</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm text-foreground/80">{condition.description}</p>
                      </CardContent>
                    </Card>
                ))}
             </div>
          </section>
        </div>
      </div>
    </div>
  );
}

    