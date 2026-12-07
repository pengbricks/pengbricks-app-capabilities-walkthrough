import type { Faq } from './types.ts';

export const faqs: Faq[] = [
  {
    question: 'Should a Page contain the SQL for a KPI?',
    answer:
      'No. Put the calculation in a metric view measure and mention it in the Page body with an @ mention, then list the metric view as a related asset. SQL copied into a Page drifts away from the official number the first time the measure changes.',
    links: [{ label: 'Pages', url: 'https://docs.databricks.com/aws/en/uc-semantics/pages' }],
  },
  {
    question: 'How do I put existing tables into a domain?',
    answer:
      'Tag their catalog or schema with the domain tag, and every table and view inside inherits it. For a single asset, tag the asset or use Add to Domain on the domain page. Tagging an asset with a subdomain tag such as sales/retail does not also tag it with the parent tag.',
    links: [{ label: 'Domains and subdomains', url: 'https://docs.databricks.com/aws/en/uc-semantics/domains' }],
  },
  {
    question: 'Can I create Pages from a glossary we already have?',
    answer:
      'Yes. In the Page editor, open Genie Code and choose Bulk import pages. Attach the glossary as files, workspace assets, MCP connections, or public links. Genie Code proposes a deduplicated set of Pages, you resolve conflicts and edit them, and it creates them as drafts for review. The Pages REST API also creates and updates Pages as code.',
    links: [{ label: 'Pages', url: 'https://docs.databricks.com/aws/en/uc-semantics/pages' }],
  },
  {
    kind: 'decision',
    question: 'When should I write a table wiki instead of a comment?',
    answer:
      'Comment every table and column. Add a wiki (Beta) only to tables people query directly that need more than a few sentences, such as how to use them and known caveats. Put a definition that applies to many tables in a Page instead.',
    links: [{ label: 'Table wikis (Beta)', url: 'https://docs.databricks.com/aws/en/uc-semantics/wikis' }],
  },
  {
    question: 'How many synonyms should a measure or Page have?',
    answer:
      'As many as people actually use, which is usually two to five. A metric view field or measure accepts up to 10. Take them from real questions and reports, and give a related but different concept, such as bookings next to net revenue, its own Page.',
    links: [
      {
        label: 'Agent metadata in metric views',
        url: 'https://docs.databricks.com/aws/en/metric-views/data-modeling/semantic-metadata',
      },
    ],
  },
  {
    question: 'Why did my metric view lose its certification?',
    answer:
      'CREATE OR REPLACE VIEW replaces the view and drops its tags, including system.certification_status. Change the definition with ALTER VIEW ... AS $$ ... $$, which keeps the tags, or set the tag again after each deploy.',
    links: [
      {
        label: 'Certify or deprecate data',
        url: 'https://docs.databricks.com/aws/en/data-governance/unity-catalog/certify-deprecate-data',
      },
    ],
  },
];
