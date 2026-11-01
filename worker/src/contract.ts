// The chat answer contract, shared by the worker (tool schemas, sanitize) and the site
// (PharmaChat). Keep this file dependency-free so both builds can import it.

export const ENUMS = {
  status: ['answered', 'needs_context', 'out_of_scope'],
  program: ['postmarketing', 'clinical_trial', 'both', 'unclear'],
  requirement_status: ['required', 'expected_by_guidance', 'not_required', 'not_found_in_sources', 'depends'],
  verdict: ['pass', 'corrected', 'needs_context'],
  confidence: ['high', 'medium', 'low'],
} as const;

export const LIMITS = {
  bottom_line: 400,
  explanation: 1400,
  suggested_inspector_response: 900,
  locator: 60,
  support: 220,
  clarifying_questions: { n: 3, len: 240 },
  follow_up_actions: { n: 5, len: 220 },
  caveats: { n: 4, len: 260 },
  citations: { n: 6 },
  issues_found: { n: 6, len: 240 },
} as const;

export const MAX_QUESTION = 600;

type OneOf<K extends keyof typeof ENUMS> = (typeof ENUMS)[K][number];

export interface Citation {
  id: string;
  title: string;
  url: string;
  locator: string;
  support: string;
}

export interface Answer {
  status: OneOf<'status'>;
  program: OneOf<'program'>;
  clarifying_questions: string[];
  bottom_line: string;
  requirement_status: OneOf<'requirement_status'>;
  explanation: string;
  citations: Citation[];
  suggested_inspector_response: string;
  follow_up_actions: string[];
  caveats: string[];
  verification: { verdict: OneOf<'verdict'>; issues_found: string[]; confidence: OneOf<'confidence'> };
}
