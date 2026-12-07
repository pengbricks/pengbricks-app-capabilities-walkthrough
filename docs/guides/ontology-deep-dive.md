# Ontologies deep dive: RDF, OWL, and the wider landscape

RDF is the data format, the ontology is the conceptual model, and OWL is the vocabulary for richer constraints and relationships. RDF provides the graph, and OWL provides the formal semantics a reasoner needs to infer facts and find contradictions.

## The short version

| Term | What it is |
|---|---|
| Ontology | A shared model of what exists in a domain and how things relate |
| RDF | Facts written as subject, predicate, object triples that form a graph |
| RDFS | Classes, subclasses, and property domains and ranges on top of RDF |
| OWL | Richer rules: disjoint classes, inverse and transitive properties, cardinality |
| SHACL | Closed-world validation of RDF data against shapes |

## How OWL reasoning behaves

- Open world: a missing fact is unknown, not false, so OWL does not flag missing data.
- No unique name assumption: two IRIs can refer to the same thing unless declared different.
- A reasoner reports contradictions, such as an individual in two disjoint classes.
- Use OWL 2 EL, QL, or RL profiles to keep reasoning fast. Use SHACL for pass-or-fail checks.

## The landscape

| Category | Examples |
|---|---|
| Triple stores | Apache Jena, RDF4J, GraphDB, Stardog, AllegroGraph, Virtuoso, Oxigraph, Amazon Neptune |
| OWL reasoners | HermiT, Pellet and Openllet, FaCT++, ELK, RDFox |
| Editors | Protégé, TopBraid EDG, PoolParty |
| Property graphs | Neo4j, TigerGraph, Memgraph, Amazon Neptune |
| Published ontologies | schema.org, Dublin Core, FIBO, SNOMED CT, Gene Ontology, BFO, DCAT, PROV-O |
| Operational ontology platforms | Palantir Foundry Ontology, Microsoft Fabric IQ |
| Semantic layers | Databricks metric views, dbt Semantic Layer, Cube, AtScale, Snowflake semantic views |
| Catalogs and glossaries | Unity Catalog domains and Pages, Collibra, Alation, Atlan |

## On Databricks

- Start with Genie Ontology for business meaning, KPIs, and AI answers.
- Keep RDF as subject, predicate, object columns in Delta tables when you receive or publish RDF.
- Use GraphFrames for graph algorithms on large edge tables.
- Load an external triple store or graph database from Delta tables only when you need SPARQL, OWL reasoning, SHACL, or interactive traversal.

## Documentation

- [W3C RDF 1.1 Primer](https://www.w3.org/TR/rdf11-primer/)
- [W3C OWL 2 Primer](https://www.w3.org/TR/owl2-primer/)
- [SHACL](https://www.w3.org/TR/shacl/)
- [Genie Ontology](https://docs.databricks.com/aws/en/genie/genie-ontology)
