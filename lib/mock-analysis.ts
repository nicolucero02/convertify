import { mockAnalyses } from "@/data/mock-analyses";
import type { LandingAnalysis } from "@/types/analysis";

const KEYWORDS = [
  { match: /agency|studio|consult/i, id: "agency-service" },
  { match: /mobile|app|consumer|habit|fitness|productivity/i, id: "consumer-app" },
  { match: /saas|dashboard|analytics|b2b|platform|startup/i, id: "saas-analytics" }
] as const;

export async function analyzeLandingMock(input: string): Promise<LandingAnalysis> {
  const matchedId =
    KEYWORDS.find(({ match }) => match.test(input))?.id ??
    mockAnalyses[input.length % mockAnalyses.length]?.id ??
    mockAnalyses[0].id;

  const baseAnalysis =
    mockAnalyses.find((analysis) => analysis.id === matchedId) ?? mockAnalyses[0];

  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        ...baseAnalysis,
        id: `${baseAnalysis.id}-${Date.now()}`
      });
    }, 1800);
  });
}
