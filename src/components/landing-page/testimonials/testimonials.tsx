/** biome-ignore-all lint/suspicious/noArrayIndexKey: necessary */
import { Star } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent } from "@/components/ui/card";

const testimonials = [
  {
    name: "Julia Santos",
    role: "Dona de Barbearia",
    avatar: "https://picsum.photos/id/43/100/100",
    text: "O DiaryFy transformou a gestão da minha barbearia. Meus clientes amam a facilidade de agendar online e o número de faltas diminuiu drasticamente!",
  },
  {
    name: "Marcos Andrade",
    role: "Nutricionista",
    avatar: "https://picsum.photos/id/40/100/100",
    text: "Consigo organizar todas as minhas consultas e focar no que realmente importa: a saúde dos meus pacientes. A interface é limpa e muito fácil de usar.",
  },
  {
    name: "PetLuxo",
    role: "Pet Shop",
    avatar: "https://picsum.photos/id/1025/100/100",
    text: "A automação de lembretes é uma ferramenta indispensável para nós. Reduziu as faltas e os clientes se sentem mais cuidados. Recomendo demais!",
  },
];

const STARS_COUNT = 5;

export function Testimonials() {
  return (
    <section
      className="light-section px-6 py-10 md:px-0 md:py-16"
      id="depoimentos"
    >
      <div className="container mx-auto">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <h2 className="font-bold font-headline text-3xl md:text-4xl">
            Amado por negócios de todos os tamanhos
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Veja o que nossos clientes estão dizendo sobre o DiaryFy.
          </p>
        </div>
        <div className="grid gap-8 lg:grid-cols-3">
          {testimonials.map((testimonial, i) => (
            <Card
              className="hover:-translate-y-2 transform transition-transform duration-300"
              key={i}
            >
              <CardContent className="pt-6">
                <div className="mb-4 flex">
                  {[...new Array(STARS_COUNT)].map((_, index) => (
                    <Star
                      className="h-5 w-5 fill-current text-yellow-500"
                      key={index}
                    />
                  ))}
                </div>
                <blockquote className="mb-4 text-lg">
                  "{testimonial.text}"
                </blockquote>
                <div className="flex items-center">
                  <Avatar>
                    <AvatarImage
                      alt={testimonial.name}
                      data-ai-hint="person face"
                      src={testimonial.avatar}
                    />
                    <AvatarFallback>
                      {testimonial.name.charAt(0)}
                    </AvatarFallback>
                  </Avatar>
                  <div className="ml-4">
                    <p className="font-semibold">{testimonial.name}</p>
                    <p className="text-muted-foreground text-sm">
                      {testimonial.role}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
