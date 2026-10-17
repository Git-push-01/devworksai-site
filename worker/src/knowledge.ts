// Verified source library for the inspection-readiness assistant.
// Excerpts were read from the primary documents (eCFR, fda.gov, database.ich.org).
// The model may cite ONLY the ids defined here; URLs are attached server-side.

export interface Source {
  id: string;
  title: string;
  url: string;
  asOf: string;
  excerpt: string;
}

export const SOURCES: Source[] = [
  {
    id: 'CFR-314.80',
    title: '21 CFR 314.80 – Postmarketing reporting of adverse drug experiences (NDA/ANDA holders)',
    url: 'https://www.ecfr.gov/current/title-21/section-314.80',
    asOf: 'eCFR current as of 2026-10-15',
    excerpt: `(a) Serious = death, life-threatening, inpatient hospitalization or prolongation, persistent or significant disability/incapacity, congenital anomaly/birth defect; important medical events may qualify based on appropriate medical judgment. Unexpected = not listed in current labeling (includes greater severity or specificity than labeled). ICSR = description of an adverse drug experience related to an individual patient or subject.
(b) Review: each applicant must promptly review all adverse drug experience information obtained or otherwise received from any source, foreign or domestic, including commercial marketing experience, postmarketing clinical investigations, postmarketing epidemiological/surveillance studies, scientific literature and unpublished scientific papers. Any person subject to paragraph (c) must develop WRITTEN PROCEDURES for the surveillance, receipt, evaluation, and reporting of postmarketing adverse drug experiences to FDA.
(c)(1)(i) 15-day Alert reports: each adverse drug experience that is both serious and unexpected, foreign or domestic, as soon as possible but no later than 15 calendar days from initial receipt by the applicant.
(c)(1)(ii) Follow-up: promptly investigate all 15-day Alert experiences; submit follow-up within 15 calendar days of receipt of new information or as requested by FDA. If additional information is not obtainable, records should be maintained of the unsuccessful steps taken to seek it.
(c)(1)(iii) Nonapplicants named on the label (manufacturer, packer, distributor) have the same obligations; they may meet them by sending all serious reports to the applicant within 5 calendar days of initial receipt, and must keep a record (copy of report, date received, date submitted to applicant, applicant name/address).
(c)(2) Periodic reports: ICSRs not reported as 15-day reports are reported quarterly for 3 years from approval, then annually. Quarterly reports due within 30 days of quarter close; annual reports within 60 days of the approval anniversary. FDA may extend or reestablish quarterly reporting. Periodic reports contain a narrative summary and analysis, an analysis of the 15-day Alert reports submitted in the interval, a history of actions taken (e.g., labeling changes, studies), and a line-listing index; plus ICSRs for all serious expected and nonserious adverse drug experiences, each submitted to FDA only once. Periodic reporting (other than 15-day reports) does not apply to information from postmarketing studies, scientific literature, or foreign marketing experience.
(d) Scientific literature: a 15-day Alert report based on literature must be accompanied by a copy of the published article; 15-day requirements apply only to case reports or formal clinical trial results in scientific and medical journals.
(e) Postmarketing studies: no 15-day report unless the applicant concludes there is a reasonable possibility that the drug caused the adverse experience.
(f) ICSR content: patient information (ID code, age/DOB, sex, weight); adverse experience (outcome, dates, narrative, terms, tests, history); suspect product (name, dose/frequency/route, therapy dates, indication, Rx/OTC, combination product, dechallenge, rechallenge, lot, expiry, NDC, concomitants); initial reporter (name, address, phone, HCP status, occupation); applicant information (report source, receipt date, application number, 15-day flag, initial/follow-up, unique case ID constant across follow-ups).
(g) Electronic format required; temporary written waivers limited, for good cause.
(i) Patient privacy: do not include patient names/addresses; assign a unique code.
(j) Recordkeeping: maintain for 10 years records of all adverse drug experiences known to the applicant, including raw data and correspondence.
(k) FDA may withdraw approval if the applicant fails to establish and maintain records and make reports required.
(l) Submission is not necessarily an admission that the drug caused or contributed to the adverse effect.`,
  },
  {
    id: 'CFR-600.80',
    title: '21 CFR 600.80 – Postmarketing reporting of adverse experiences (licensed biological products)',
    url: 'https://www.ecfr.gov/current/title-21/section-600.80',
    asOf: 'eCFR current as of 2026-10-15',
    excerpt: `Parallel to 314.80 for BLA holders. (c)(1)(i) 15-day Alert reports for each adverse experience that is both serious and unexpected, foreign or domestic, no later than 15 calendar days from initial receipt by the applicant. (c)(1)(ii) follow-up within 15 calendar days of new information; document unsuccessful attempts. (c)(1)(iii) applies also to any person named on the label as manufacturer, packer, distributor, shared manufacturer, joint manufacturer, or participant in divided manufacturing; such persons may instead send serious reports to the applicant within 5 calendar days and keep records. (c)(2) periodic reports quarterly for 3 years from issuance of the biologics license then annually; quarterly within 30 days of quarter close, annual within 60 days of the license anniversary. (b) written procedures required for surveillance, receipt, evaluation, and reporting. Recordkeeping: 10 years for records of all adverse experiences known to the applicant including raw data and correspondence. Failure to establish and maintain records and make reports may lead to revocation of the biologics license (21 CFR 601.5).`,
  },
  {
    id: 'CFR-312.32',
    title: '21 CFR 312.32 – IND safety reporting (clinical trials)',
    url: 'https://www.ecfr.gov/current/title-21/section-312.32',
    asOf: 'eCFR current as of 2026-10-15; a terminology-only direct final rule (91 FR 60003, Sept. 22, 2026, "animal" → "nonclinical") is effective Feb 4, 2027 and adds no new requirements',
    excerpt: `(b) Sponsor must promptly review all safety-relevant information from foreign or domestic sources (clinical/epidemiological investigations, animal or in vitro studies, literature, unpublished papers, foreign regulatory reports).
(c)(1) IND safety reports to FDA and all participating investigators as soon as possible, no later than 15 calendar days after the sponsor determines the information qualifies under (c)(1)(i)–(iv): (i) serious AND unexpected suspected adverse reaction (SUSAR) – only when there is evidence suggesting a causal relationship (e.g., single occurrence of an uncommon event strongly associated with drug exposure; aggregate analysis showing higher frequency in treatment vs control); (ii) findings from other studies (epidemiological, pooled, clinical) suggesting significant human risk; (iii) findings from animal or in vitro testing suggesting significant human risk; (iv) clinically important increase in rate of a serious suspected adverse reaction over that in the protocol or investigator brochure. Each report must identify previous similar reports and analyze significance.
(c)(1)(v) Format: narrative, FDA Form 3500A, or electronic format; foreign cases may use CIOMS I. Label "IND Safety Report". FDA may request more data, due within 15 calendar days.
(c)(2) Unexpected FATAL or LIFE-THREATENING suspected adverse reaction: notify FDA no later than 7 calendar days after initial receipt.
(c)(4) Marketed drug studied under an IND: IND safety reports for suspected adverse reactions in the study, and postmarketing safety reporting (310.305, 314.80, 600.80) also applies.
(c)(5) Study endpoints (e.g., mortality) are reported per protocol, not ordinarily as IND safety reports, unless a serious unexpected event with evidence of causal relationship occurs (e.g., death from anaphylaxis).
(d) Follow-up: promptly investigate all safety information; submit relevant follow-up as soon as available, labeled "Followup IND Safety Report"; if an event later becomes reportable, report within 15 calendar days of that determination.
(e) Submission is not necessarily an admission of causality.`,
  },
  {
    id: 'FDA-CP-7353.001',
    title: 'FDA Compliance Program 7353.001 – Postmarketing Adverse Drug Experience (PADE) Inspections (issued 10/18/2022)',
    url: 'https://www.fda.gov/media/84969/download',
    asOf: 'Issued 2022-10-18',
    excerpt: `This is the document FDA investigators follow for postmarketing ICSR inspections.
Selection: CDER Office of Compliance/OSI Pharmacovigilance Compliance (PVC) Team uses a risk-based approach; no ad hoc or field-initiated PADE inspections. Investigator contacts the PVC Team at least two weeks before inspection. A PVC Team CSO may join as SME. Any 483 is copied to the PVC Team within three business days of closeout; the firm's 483 response goes to the PVC Team.
Entities covered: applicants, nonapplicants (label manufacturers/packers/distributors), biologic license holders, and contractors working on their behalf. Obligations may be contracted out but the application holder/license holder/nonapplicant retains the obligation to ensure compliance.
Evaluation of every ICSR: spontaneous vs solicited; serious vs nonserious; expected vs unexpected (per current U.S. label); solicited events also get a causality assessment.
Inspectional coverage (Part III.1.A):
(1) Written procedures for surveillance, receipt, evaluation, reporting – maintained AND followed, including procedures for contractors/business partners. Surveillance sources to check: commercial marketing experience, postmarketing clinical investigations, scientific literature, medical information requests, patient assistance and support programs, business partners, firm-sponsored websites and social media, legal cases, product complaint files; foreign and domestic. Receipt: the reporting clock starts the day the firm, its contractors or business partners obtain the minimum data set: (1) identifiable patient, (2) identifiable reporter, (3) suspect product, (4) event; date of receipt must be accurately determined and documented for initial and follow-up information by any method. Evaluation: how an adverse experience is determined to be present; spontaneous vs solicited; seriousness and expectedness; causality for solicited; prompt investigation of serious unexpected cases and documentation of all follow-up attempts. Reporting: spontaneous serious unexpected (foreign or domestic) within 15 calendar days; solicited events serious, unexpected AND possibly related within 15 calendar days; for each late 15-day report the firm should provide justification and appropriate corrective actions; domestic spontaneous non-expedited ICSRs submitted with or before the periodic report; whether the firm holds adverse event data not reported as required.
(2) ICSRs: valid ICSR has suspect drug, adverse experience, identifiable patient, identifiable reporter; check required elements and documented efforts to obtain missing information; sample source documents versus submitted ICSRs for accuracy/completeness; prompt and adequate follow-up of expedited ICSRs; whether firm uses a standardized medical dictionary.
(3) Literature: whether and how often literature is reviewed; expedited ICSRs for serious unexpected literature cases with a copy of the article (English translation of the abstract for foreign-language articles).
(4) Foreign reports: written procedures for affiliates, subsidiaries, contractors, business partners outside the U.S.; serious unlabeled foreign events submitted within 15 calendar days.
(5) Solicited data: identify and monitor all sources (postmarketing studies, patient engagement/support programs, etc.) so PV personnel receive all potential adverse experiences; addressed in written procedures.
Background list of U.S. requirements: 21 CFR 310.305, 314.80, 314.81(b)(2), 314.90, 314.98, 314.540, 314.630, 600.80, 601.28, 601.44, 601.70, 601.93, 21 CFR part 4 subpart B (combination products), 329.100 (OTC monograph). Periodic reports include PADERs, PAERs, PSRs, PBRERs and annual reports. OTC monograph drugs: serious adverse events within 15 business days (FD&C Act section 760).`,
  },
  {
    id: 'FDA-PADE-PAGE',
    title: 'FDA – Postmarketing Adverse Event Reporting Compliance Program (web page)',
    url: 'https://www.fda.gov/drugs/surveillance-post-drug-approval-activities/postmarketing-adverse-event-reporting-compliance-program',
    asOf: 'Page read 2026-10-17',
    excerpt: `FDA inspects companies with an approved application (NDA, ANDA, BLA) regardless of whether the product is marketed; other stakeholders (manufacturers, packers, distributors, retailers named on the label); and entities contracted to process adverse event information. Data elements required for a valid submission and evaluated during inspections: identifiable patient, suspect drug or biological product, adverse event or report of death, identifiable reporter. FDA may take enforcement action if issues found during inspections are not promptly and adequately corrected.`,
  },
  {
    id: 'FDA-IND-SAFETY',
    title: 'FDA – IND Application Reporting: IND Safety Reports (web page)',
    url: 'https://www.fda.gov/drugs/investigational-new-drug-application-ind/ind-application-reporting-ind-safety-reports',
    asOf: 'Page read 2026-10-17',
    excerpt: `Restates the 21 CFR 312.32(a) definitions: adverse event, suspected adverse reaction ("reasonable possibility" = evidence to suggest a causal relationship), serious, life-threatening, and unexpected (judged against the investigator's brochure, or the general investigational plan if no IB).`,
  },
  {
    id: 'ICH-E2D-R1',
    title: 'ICH E2D(R1) – Post-Approval Safety Data: Definitions and Standards for Management and Reporting of ICSRs (Step 4, 15 Sept 2025)',
    url: 'https://database.ich.org/sites/default/files/ICH_E2D%28R1%29_Step4_FinalGuideline_2025_0819.pdf',
    asOf: 'Step 4 adopted 2025-09-15; FDA published as final guidance (docket FDA-2024-D-0803, announced March 2026), replacing the 2003 E2D',
    excerpt: `§5.2 Timeframes: ICSRs meeting expedited criteria should be submitted as soon as possible but not later than 15 calendar days after day zero. The clock starts when ANY personnel of the MAH (including service providers and contractual partners acting on its behalf) obtains sufficient information to determine the case meets the minimum criteria. Day zero for follow-up information is the date the MAH receives the additional information; a non-expedited case reclassified (e.g., non-serious to serious) on follow-up becomes expedited with day zero at receipt of that follow-up. A correction/amendment with no new information does not get a new day zero.
§6 Good case management: retain the primary source's verbatim terms; avoid inference/imputation; MAH evaluations should be clearly identified; follow up as needed.
§6.1 Identifiability: patient identifiable if e.g. age/age category, gestational age, sex, initials, date of birth, name, or ID number; reporter identifiable by e.g. name, initials, address, qualification; anonymous reporters still reported if an individual reporter is known to exist. Second-hand reports are incomplete; attempt verification where feasible. "Twenty patients experienced…" with no qualifying descriptors is not a case until the four minimum criteria are met. For digital platforms a username/handle alone is insufficient; the person must have experienced the event or have first-hand information.
§6.2 Narrative: stand-alone medical story in chronological order of the patient's experience; avoid abbreviations; reflect terms accurately in E2B data elements.
§6.3 Clinical case evaluation questions (seriousness, diagnosis, tests, alternative causes, temporal association, outcome, what more is needed).
§6.4 Follow-up: highest priority is serious and unexpected, then serious expected and non-serious unexpected, plus cases of special interest; ALL requests/attempts for follow-up must be documented; use targeted questionnaires; trained personnel; caution following up private messages on digital platforms. Pregnancy reports: follow up all HCP/consumer reports where embryo/foetus could have been exposed.
§6.5 Contractual agreements must specify management and reporting of ICSRs, timelines and responsibilities; the MAH is ultimately responsible for reporting within required timelines.
§6.6 Duplicate management is an important element of case management.
§6.7 ICSRs should be transmitted electronically in ICH E2B format; MedDRA (ICH M1) is used for coding.
New in R1 vs 2003 E2D: clarifies new sources including digital platforms (social media), market research programs, patient support programs, and non-interventional studies.`,
  },
  {
    id: 'ICH-E2A',
    title: 'ICH E2A – Clinical Safety Data Management: Definitions and Standards for Expedited Reporting',
    url: 'https://database.ich.org/sites/default/files/E2A_Guideline.pdf',
    asOf: 'Step 4, 27 October 1994',
    excerpt: `Expedited reporting time frames for clinical investigations: fatal or life-threatening unexpected ADRs – notify regulators as soon as possible but no later than 7 calendar days after the sponsor's first knowledge that the case qualifies, followed by as complete a report as possible within 8 additional calendar days (assessment of importance and implication, including relevant previous experience). All other serious unexpected ADRs – no later than 15 calendar days after first knowledge that the case meets minimum criteria. Initial reports should be submitted within the time frames even if information is incomplete.`,
  },
  {
    id: 'ICH-E2C-R2',
    title: 'ICH E2C(R2) – Periodic Benefit-Risk Evaluation Report (PBRER)',
    url: 'https://database.ich.org/sites/default/files/E2C_R2_Guideline.pdf',
    asOf: 'Step 4, 17 December 2012',
    excerpt: `PBRER submission timelines after the data lock point (DLP is day 0): intervals of 6 or 12 months – within 70 calendar days; intervals longer than 12 months – within 90 calendar days; ad hoc PBRERs – 90 calendar days unless otherwise specified. Where national or regional requirements differ, those apply. (FDA's own periodic report deadlines for NDA/BLA holders are set in 21 CFR 314.80(c)(2) / 600.80(c)(2); FDA Compliance Program 7353.001 lists PBRERs among accepted periodic report types.)`,
  },
  {
    id: 'ICH-E2F',
    title: 'ICH E2F – Development Safety Update Report (DSUR)',
    url: 'https://database.ich.org/sites/default/files/E2F_Guideline.pdf',
    asOf: 'Step 4, 17 August 2010',
    excerpt: `The DSUR is an annual report on an investigational drug; it is intended to meet requirements currently met by the US IND Annual Report and can take its place. Data lock point is the last day of the one-year reporting period; the DSUR should be submitted no later than 60 calendar days after the data lock point. Annual period is based on the Development International Birth Date (first authorisation of a clinical trial in any country). When development continues after marketing approval, both a PSUR/PBRER and a DSUR may be needed and data lock points can be synchronised.`,
  },
  {
    id: 'ICH-E2E',
    title: 'ICH E2E – Pharmacovigilance Planning',
    url: 'https://database.ich.org/sites/default/files/E2E_Guideline.pdf',
    asOf: 'Step 4, 18 November 2004',
    excerpt: `Describes the Safety Specification and the Pharmacovigilance Plan (structure in section 3.1) prepared at the end of clinical development/for marketing applications to plan postmarketing safety activities.`,
  },
];

// Client-specific layer. The public demo ships with NONE. For a client deployment, add that
// company's SOPs, work instructions, safety data exchange agreements, internal guidance and
// local rules here (or load them per tenant from private storage). Ids must start with
// "CLIENT-". The model treats them as internal procedures, never as regulations, and compares
// practice against both layers. Deploy each client as its own isolated Worker + secrets.
export const CLIENT_SOURCES: Source[] = [];

const ALL_SOURCES: Source[] = [...SOURCES, ...CLIENT_SOURCES];

export const SOURCE_IDS = ALL_SOURCES.map((s) => s.id);

export function sourceById(id: string): Source | undefined {
  return ALL_SOURCES.find((s) => s.id === id);
}

export function sourcesAsPromptText(): string {
  return ALL_SOURCES.map(
    (s) => `<source id="${s.id}">\nTitle: ${s.title}\nCurrency: ${s.asOf}\n${s.excerpt}\n</source>`,
  ).join('\n\n');
}
