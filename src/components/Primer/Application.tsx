import ApplicationForm from "@/components/ApplicationForm/ApplicationForm";
import { Container } from "@/components/Primer/Container";
import { SectionHeading } from "@/components/Primer/SectionHeading";

export function Application() {
  return (
    <section
      id="application"
      aria-labelledby="application-title"
      className="scroll-mt-14 py-16 sm:scroll-mt-32 sm:py-20 lg:py-32"
    >
      <Container>
        <SectionHeading number="1" id="application-title">
          One Minute Application
        </SectionHeading>
        <p className="font-display mt-8 text-4xl font-bold tracking-tight text-slate-900">
          Fill out this quick application so we can find the best lender to meet
          your needs.
        </p>
      </Container>
      <Container size="lg" className="mt-16">
        <ApplicationForm />
      </Container>
    </section>
  );
}
