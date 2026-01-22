import { Link, useParams } from "react-router-dom";
import { getCaseStudyBySlug } from "@/content/caseStudies";
import CaseStudyLayout from "./CaseStudyLayout";
import { Button } from "@/components/ui/button";

export default function CaseStudyPage() {
  const { slug } = useParams();
  const cs = slug ? getCaseStudyBySlug(slug) : undefined;

  if (!cs) {
    return (
      <main className="min-h-screen bg-background">
        <div className="container py-16">
          <h1 className="text-3xl font-semibold tracking-tight">Case study not found</h1>
          <p className="mt-2 text-muted-foreground">The link may be outdated, or the case study was renamed.</p>
          <div className="mt-6 flex gap-3">
            <Button asChild>
              <Link to="/work">Back to work</Link>
            </Button>
            <Button asChild variant="outline">
              <Link to="/">Home</Link>
            </Button>
          </div>
        </div>
      </main>
    );
  }

  return <CaseStudyLayout caseStudy={cs} />;
}
