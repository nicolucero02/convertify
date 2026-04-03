import { analyzeLandingMock } from "@/lib/mock-analysis";
import type { LandingAnalysis } from "@/types/analysis";

export interface Analyzer {
  analyze(input: string): Promise<LandingAnalysis>;
}

class MockAnalyzer implements Analyzer {
  async analyze(input: string) {
    return analyzeLandingMock(input);
  }
}

export const analyzer: Analyzer = new MockAnalyzer();
