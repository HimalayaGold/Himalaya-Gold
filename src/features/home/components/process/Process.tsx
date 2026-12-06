import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PROCESS_STEPS } from "@/features/home/components/process/data";
import { ProcessCard } from "./ProcessCard";

/**
 * "Check the Process" section.
 * - Server component: only each ProcessCard is a client component.
 * - Cards are mapped from PROCESS_STEPS data.
 * - No full-width wrapper needed: the section background is the same
 *   cream-50 as the page body, so Container can be the <section> itself.
 */
export function Process() {
  return (
    <Container
      as="section"
      id="process"
      aria-labelledby="process-heading"
      className="py-14 sm:py-20"
    >
      <SectionHeading className="mb-8 sm:mb-12">
        <span id="process-heading">Check the Process</span>
      </SectionHeading>

      <ul className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
        {PROCESS_STEPS.map((step, index) => (
          <ProcessCard key={step.id} step={step} index={index} />
        ))}
      </ul>
    </Container>
  );
}