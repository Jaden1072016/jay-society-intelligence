import { Container, ButtonLink } from "@/components/ui";

export default function NotFound() {
  return (
    <Container className="py-32">
      <h1 className="font-display text-5xl font-semibold tracking-[-0.03em]">Page not found</h1>
      <p className="mt-4 max-w-md text-soft">The page you are looking for does not exist or has moved.</p>
      <div className="mt-8">
        <ButtonLink href="/">Go to the home page</ButtonLink>
      </div>
    </Container>
  );
}
