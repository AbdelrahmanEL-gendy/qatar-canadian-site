import { Button } from "@/components/ui";

export default function NotFound() {
  return (
    <section className="grid min-h-[80svh] place-items-center pt-32 pb-24">
      <div className="container-site text-center">
        <p className="t-label text-sage-600">Error 404</p>
        <h1 className="t-h2 mx-auto mt-4 max-w-[10em] text-forest-900">This page isn&rsquo;t on the plan</h1>
        <p className="mx-auto mt-5 max-w-[40ch] text-sage-700">The link may be out of date. Our projects and services are a click away.</p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <Button href="/">Back to home</Button>
          <Button href="/projects" variant="dark">
            View projects
          </Button>
        </div>
      </div>
    </section>
  );
}
