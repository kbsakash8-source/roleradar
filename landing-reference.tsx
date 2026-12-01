import { useMemo, useState, type FormEvent } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { ArrowRight, Building2, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { POPULAR_COMPANIES } from "@/lib/roleradar/catalog";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "RoleRadar — Prepare smarter for your next interview" },
      {
        name: "description",
        content:
          "Research companies, understand job roles, explore workplace insights and discover interview questions in one place.",
      },
      { property: "og:title", content: "RoleRadar — Prepare smarter for your next interview" },
      {
        property: "og:description",
        content:
          "Research companies, understand job roles, explore workplace insights and discover interview questions in one place.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: LandingPage,
});

function LandingPage() {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [error, setError] = useState("");

  const trimmedQuery = query.trim();

  const matchingCompanies = useMemo(() => {
    if (!trimmedQuery) return POPULAR_COMPANIES;
    const lower = trimmedQuery.toLowerCase();
    return POPULAR_COMPANIES.filter(
      (c) => c.name.toLowerCase().includes(lower) || c.sector.toLowerCase().includes(lower),
    );
  }, [trimmedQuery]);

  const exactMatch = useMemo(
    () => POPULAR_COMPANIES.find((c) => c.name.toLowerCase() === trimmedQuery.toLowerCase()),
    [trimmedQuery],
  );

  function selectCompany(companyName: string) {
    const clean = companyName.trim();
    if (!clean) {
      setError("Please enter or select a company name to continue.");
      return;
    }
    setError("");
    void navigate({ to: "/select", search: { company: clean } });
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (exactMatch) {
      selectCompany(exactMatch.name);
      return;
    }
    selectCompany(trimmedQuery);
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      <section className="mx-auto max-w-3xl text-center">
        <p className="text-xs font-semibold uppercase tracking-widest text-primary">
          Career Intelligence Workspace
        </p>
        <h1 className="mt-3 text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
          Prepare smarter for your next interview.
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
          Research companies, understand job roles, explore workplace insights and discover
          interview questions in one place.
        </p>

        <form
          onSubmit={handleSubmit}
          className="surface-card mx-auto mt-8 flex flex-col gap-2.5 p-2.5 sm:flex-row sm:items-center"
          noValidate
        >
          <div className="relative flex-1">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
              aria-hidden="true"
            />
            <Input
              type="text"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                if (error) setError("");
              }}
              placeholder="Search a company or enter any custom company name..."
              aria-label="Company name"
              className="h-11 border-0 bg-transparent pl-10 text-base shadow-none focus-visible:ring-0"
            />
          </div>
          <Button type="submit" size="lg" className="h-11 px-6">
            Continue
            <ArrowRight className="size-4" aria-hidden="true" />
          </Button>
        </form>

        {error && (
          <p role="alert" className="mt-2.5 text-sm font-medium text-destructive">
            {error}
          </p>
        )}

        {trimmedQuery && !exactMatch && (
          <div className="mt-3 flex justify-center">
            <Button
              type="button"
              variant="secondary"
              size="sm"
              onClick={() => selectCompany(trimmedQuery)}
            >
              <Building2 className="size-3.5 text-primary" aria-hidden="true" />
              Research custom company: &ldquo;{trimmedQuery}&rdquo;
            </Button>
          </div>
        )}
      </section>

      <section className="mt-14" aria-labelledby="popular-companies-heading">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 id="popular-companies-heading" className="text-xl font-semibold text-foreground">
            Popular Companies
          </h2>
          <p className="text-sm text-muted-foreground">
            {trimmedQuery
              ? `${matchingCompanies.length} matching popular ${matchingCompanies.length === 1 ? "company" : "companies"}`
              : "Select a company to choose your target role"}
          </p>
        </div>

        {matchingCompanies.length === 0 ? (
          <div className="surface-card mt-5 p-8 text-center">
            <p className="text-sm text-muted-foreground">
              No popular company matches &ldquo;{trimmedQuery}&rdquo;. You can still research it as
              a custom company.
            </p>
            <Button
              type="button"
              className="mt-4"
              onClick={() => selectCompany(trimmedQuery)}
            >
              Continue with &ldquo;{trimmedQuery}&rdquo;
              <ArrowRight className="size-4" aria-hidden="true" />
            </Button>
          </div>
        ) : (
          <div className="mt-5 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-5">
            {matchingCompanies.map((company) => (
              <button
                key={company.name}
                type="button"
                onClick={() => selectCompany(company.name)}
                className="surface-card-interactive group flex flex-col justify-between p-4 text-left focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex size-9 items-center justify-center rounded-lg bg-accent font-display text-xs font-bold text-accent-foreground">
                    {company.initials}
                  </span>
                  <ArrowRight
                    className="size-4 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-primary"
                    aria-hidden="true"
                  />
                </div>
                <div className="mt-4">
                  <p className="font-display text-base font-semibold text-foreground">
                    {company.name}
                  </p>
                  <p className="mt-0.5 text-xs text-muted-foreground">{company.sector}</p>
                </div>
              </button>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
