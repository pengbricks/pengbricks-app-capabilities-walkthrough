import type { Faq } from './types.ts';

export const faqs: Faq[] = [
  {
    question: 'What is the difference between an ontology, RDF, and OWL?',
    answer:
      'An ontology is the conceptual model of what exists in a domain and how things relate. RDF is the data format that writes facts as subject, predicate, object triples, which together form a graph. OWL is a language built on RDF and RDFS for richer rules, such as disjoint classes, inverse and transitive properties, and cardinality, so a reasoner can infer facts and detect contradictions.',
    links: [
      { label: 'W3C RDF 1.1 Primer', url: 'https://www.w3.org/TR/rdf11-primer/' },
      { label: 'W3C OWL 2 Primer', url: 'https://www.w3.org/TR/owl2-primer/' },
    ],
  },
  {
    question: 'Why does my OWL rule not flag missing data?',
    answer:
      'OWL assumes an open world, where a fact that is not recorded is unknown rather than false. A rule that every employee has exactly one department makes a reasoner conclude that an employee with none recorded has an unknown department. Use SHACL shapes when data must pass or fail a check.',
    links: [{ label: 'SHACL', url: 'https://www.w3.org/TR/shacl/' }],
  },
  {
    kind: 'decision',
    question: 'Should I use a triple store or a property graph database?',
    answer:
      'Use a triple store when you need standard vocabularies, global identifiers, OWL reasoning, or SHACL validation, usually to exchange or integrate data across organizations. Use a property graph database when one application needs fast traversal and graph algorithms over nodes and edges with properties. Some products, such as Amazon Neptune, support both models.',
  },
  {
    question: 'What is the difference between a semantic layer and an ontology?',
    answer:
      'A semantic layer turns a KPI such as revenue into SQL, so every tool returns the same number. An ontology states what a thing is and how it relates to other things, and with OWL a reasoner can infer new facts. Genie Ontology combines both ideas, with metric views for calculations and Pages and domains for meaning.',
    links: [{ label: 'Metric views', url: 'https://docs.databricks.com/aws/en/uc-semantics/metric-views' }],
  },
  {
    question: 'Is Genie Ontology an RDF or OWL ontology?',
    answer:
      'No. Genie Ontology uses the same idea, a shared model of the business, but builds it from Unity Catalog objects: domains, Pages, metric views, certification, and curated Genie Agents. An existing OWL or RDF ontology is still a good source for Page definitions, synonyms, and the domain tree.',
    links: [{ label: 'Genie Ontology', url: 'https://docs.databricks.com/aws/en/genie/genie-ontology' }],
  },
  {
    question: 'Can I keep RDF data on Databricks?',
    answer:
      'Yes. Store triples as subject, predicate, and object columns in a Delta table under Unity Catalog, and parse or serialize RDF with Python libraries such as rdflib or pyoxigraph. You query the triples with SQL joins. For SPARQL, OWL reasoning, or SHACL, load the graph from those tables into a triple store.',
    links: [{ label: 'rdflib', url: 'https://rdflib.readthedocs.io/' }],
  },
];
