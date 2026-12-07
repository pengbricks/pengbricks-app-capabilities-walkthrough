# Databricks Ontology examples and templates

Copyable templates and worked examples for each building block of Genie Ontology, all using one Students domain at a university.

## Templates in the guide

- Reference architecture for one domain: Page, metric view, tables, Genie Agent, Genie Ontology, and its consumers.
- Domain tree example and a domain template, with the same domain as Terraform.
- Governed tag starter set, with SQL and Terraform.
- Page template, an anatomy diagram, and what each kind of Page must cover.
- A worked Retention rate Page and a weak-versus-strong comparison.
- Table and column comments, and a table wiki template (Beta).
- A metric view with agent metadata: comments, display names, formats, and synonyms.
- Genie Agent text instructions and a benchmark set.
- A review checklist for each object before certification.

## Key rules

- A Page explains a term; the metric view computes it. Link them both ways.
- Tag catalogs and schemas with domain tags so new tables inherit them.
- Governed tag keys are case sensitive and cannot contain a period or a slash.
- CREATE OR REPLACE VIEW drops a metric view's tags. Use ALTER VIEW to keep certification.
- Certify only when the owner, sources, calculation, and benchmarks agree.

## Documentation

- [Pages](https://docs.databricks.com/aws/en/uc-semantics/pages)
- [Domains and subdomains](https://docs.databricks.com/aws/en/uc-semantics/domains)
- [Governed tags](https://docs.databricks.com/aws/en/admin/governed-tags)
- [Agent metadata in metric views](https://docs.databricks.com/aws/en/uc-semantics/agent-metadata)
