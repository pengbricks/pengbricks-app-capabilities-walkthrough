import type { Faq } from './types.ts';

export const faqs: Faq[] = [
  {
    question: 'What is a competency question?',
    answer:
      'A question the ontology must be able to answer, written with domain experts before modeling starts, such as which students take a course offered outside their major’s department. Each question gets an expected answer over sample data and becomes a query that runs as a test on every change.',
  },
  {
    kind: 'decision',
    question: 'Should I build my own ontology or reuse a published one?',
    answer:
      'Reuse first. Search Linked Open Vocabularies, BioPortal, the OBO Foundry, and the industry ontologies in your field, extract the terms you need with their original IRIs, and model only the gaps. Map close but inexact matches with skos:closeMatch rather than owl:equivalentClass.',
    links: [{ label: 'Linked Open Vocabularies', url: 'https://lov.linkeddata.es/' }],
  },
  {
    kind: 'tradeoff',
    question: 'Should IRIs be readable names or opaque codes?',
    answer:
      'Readable IRIs such as ex:Student are easier to work with in small business ontologies whose names are stable. Opaque IRIs such as GO:0008150 survive renames and suit large, multilingual, or long-lived ontologies, but need tools that show labels. In both cases the IRI never changes, and the label carries the name people read.',
  },
  {
    question: 'Why did my reasoner classify a workshop as a course section?',
    answer:
      'rdfs:domain and rdfs:range are inference rules, not checks. If taughtBy has the domain CourseSection, anything that is taughtBy someone is inferred to be a CourseSection. Widen the domain to a shared parent, or leave it out, and check data with SHACL instead.',
  },
  {
    question: 'How do I retire a term without breaking consumers?',
    answer:
      'Mark it with owl:deprecated true, point to its replacement with dcterms:isReplacedBy, note the change in the changelog, and keep the term for at least one major version. Never reuse or rename the IRI.',
  },
  {
    question: 'How do these practices apply to Genie Ontology?',
    answer:
      'Competency questions become Genie benchmarks, modules become domains and subdomains with curator groups, definitions and synonyms live in Pages and metric views, calculations live in metric view measures, and retirement uses certification and deprecation.',
    links: [{ label: 'Test and monitor a Genie Agent', url: 'https://docs.databricks.com/aws/en/genie-agents/monitor' }],
  },
];
