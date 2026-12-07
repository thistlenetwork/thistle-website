// Apprenticeship roles for the Opportunities page (preview data).
// In the finished version these come from the database, after a lead has checked each one.
// Only the server functions read this file: the page never sees the full list unless the member code has been entered.
//
// closes: "YYYY-MM-DD", or null for rolling recruitment. Roles past their closing date are left out automatically.
// notYetOpen: true for roles expected later, with "expected" saying what we know from last year.

export const CHECKED = "2026-11-22"; // when these listings were last checked against the employers' own pages

export const ROLES = [
  {
    employer: "Lloyds Banking Group", role: "Accountancy Graduate Apprenticeship", sector: "Finance & banking",
    location: "Edinburgh", level: "Graduate Apprenticeship", closes: "2027-01-26", start: "Sep 2027", salary: "£27,400",
    requirements: "Must live in Scotland. Five years, with an MAcc from Edinburgh Napier and ACCA.",
    link: "https://www.lloydsbankinggroup.com/careers/job-search/workday-job.164867.html"
  },
  {
    employer: "Lloyds Banking Group", role: "Consumer Financial Services Professional Apprentice", sector: "Finance & banking",
    location: "Edinburgh", level: "Higher or degree apprenticeship", closes: "2027-01-26", start: "Apr 2027", salary: "£27,400",
    requirements: "Three years, with a Chartered Banker Institute qualification. 13 places.",
    link: "https://www.findapprenticeship.service.gov.uk/apprenticeship/VAC2000062685"
  },
  {
    employer: "Morgan Stanley", role: "Accounting Graduate Apprenticeship", sector: "Finance & banking",
    location: "Glasgow", level: "Graduate Apprenticeship", closes: null, start: "Sep 2027", salary: null,
    requirements: "5 Highers at BBBBB, including Maths and English (can be predicted). For S5 and S6 pupils.",
    link: "https://www.brightnetwork.co.uk/graduate-jobs/morgan-stanley/accounting-graduate-apprenticeship-programme-2027"
  },
  {
    employer: "Grant Thornton", role: "Public Sector Audit School Leaver Programme", sector: "Accountancy",
    location: "Glasgow", level: "School leaver programme", closes: null, start: "Autumn 2027", salary: "£29,000",
    requirements: "Flexible entry requirements.",
    link: "https://www.grantthornton.co.uk/careers/early-careers-job-search/public-sector-audit-school-leaver-programme-autumn-2027---glasgow_trn27_1332/"
  },
  {
    employer: "Grant Thornton", role: "Private Capital Audit School Leaver Programme", sector: "Accountancy",
    location: "Glasgow", level: "School leaver programme", closes: null, start: "Autumn 2027", salary: null,
    requirements: null,
    link: "https://www.grantthornton.co.uk/careers/early-careers-job-search/private-capital-audit-school-leaver-programme-autumn-2027---glasgow_trn27_1312/"
  },
  {
    employer: "Accenture", role: "Technology Graduate Apprenticeship", sector: "Technology",
    location: "Glasgow", level: "Graduate Apprenticeship", closes: null, start: "Sep 2027", salary: "£26,299",
    requirements: "BSc Software Development at Glasgow Caledonian over four years. May close early.",
    link: "https://www.gradcracker.com/hub/269/accenture/degree-apprenticeship/87446/technology-degree-apprenticeship-2027"
  },
  {
    employer: "Barclays", role: "Compliance Analyst Higher Apprenticeship", sector: "Finance & banking",
    location: "Glasgow", level: "Higher or degree apprenticeship", closes: "2026-11-27", start: "Aug 2027", salary: "£25,200",
    requirements: "Must be living in Scotland from 1 August 2027.",
    link: "https://search.jobs.barclays/job/glasgow/2027-compliance-analyst-higher-apprenticeship-programme-glasgow/13015/100411086160"
  },
  {
    employer: "Forvis Mazars", role: "Audit School Leaver (Mid Market)", sector: "Accountancy",
    location: "Glasgow", level: "School leaver programme", closes: "2026-11-30", start: "Sep 2027", salary: null,
    requirements: "Maths and English at Grade 4/C or equivalent, plus 112 UCAS points.",
    link: "https://targetjobs.co.uk/jobs/audit-mid-market-school-leaver-glasgow-september-2027-256499"
  },

  // Not open yet: what we know from last year
  {
    employer: "JPMorganChase", role: "Software Development and Financial Services Graduate Apprenticeships", sector: "Finance & banking",
    location: "Glasgow, Edinburgh", level: "Graduate Apprenticeship", notYetOpen: true, expected: "Usually opens in January",
    link: "https://www.jpmorganchase.com/careers/explore-opportunities/programs/software-engineer-graduate-level-apprenticeship"
  },
  {
    employer: "ScottishPower / SP Energy Networks", role: "Craft, Power Engineering and Graduate Apprenticeships", sector: "Engineering & energy",
    location: "Central & Southern Scotland", level: "Several types", notYetOpen: true, expected: "Last year's intake closed on 22 February",
    link: "https://www.scottishpower.com/people_careers/careers/apprenticeship_training_programmes/graduate_degree_apprenticeship"
  },
  {
    employer: "Network Rail", role: "Engineering Apprenticeship (3 years)", sector: "Engineering & energy",
    location: "Across Scotland", level: "Modern Apprenticeship", notYetOpen: true, expected: "Last year it opened in late January",
    link: "https://www.networkrailmediacentre.co.uk/news/network-rail-seeking-26-apprentices-across-scotland"
  },
  {
    employer: "NatWest Group", role: "Modern Apprenticeships (customer service, cyber, IT, project management)", sector: "Finance & banking",
    location: "Edinburgh", level: "Modern Apprenticeship", notYetOpen: true, expected: "Last year they were posted in May and June",
    link: "https://jobs.natwestgroup.com/"
  }
];
