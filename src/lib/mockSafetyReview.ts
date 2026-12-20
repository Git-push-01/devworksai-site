export function mockSafetyReview(potential: boolean) {
  return [
    {
      element: 'Identifiable patient',
      status: 'Not established',
      evidence: potential
        ? 'The fictional comment describes an experience, but identity has not been established.'
        : 'No patient is described in this example.',
    },
    {
      element: 'Identifiable reporter',
      status: 'Not established',
      evidence: 'A fictional username alone does not establish an identifiable reporter.',
    },
    {
      element: 'Suspect product',
      status: potential ? 'Mentioned in example' : 'Not established',
      evidence: potential
        ? 'The fictional comment mentions an example product; the product must be verified.'
        : 'The post context alone does not establish a suspect product for a case.',
    },
    {
      element: 'Adverse experience',
      status: potential ? 'Mentioned in example' : 'Not established',
      evidence: potential
        ? 'The fictional comment describes a symptom; a reviewer must assess the context.'
        : 'No adverse experience is described in this example.',
    },
  ];
}
