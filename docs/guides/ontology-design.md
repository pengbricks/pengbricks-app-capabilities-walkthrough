# Ontology design best practices

Keep an ontology small, correct, and stable: start from competency questions, reuse published vocabularies, name and define every term, model with proven rules and patterns, and test and version it like code.

## Recommended design

- Write the scope in one paragraph and 10 to 30 competency questions with expected answers.
- Reuse terms from published ontologies. Extract modules and keep original IRIs; map inexact matches with SKOS.
- Use UpperCamelCase singular nouns for classes and lowerCamelCase verb phrases for properties.
- Give every term a label, synonyms, and a genus-and-differentia definition.
- Mint permanent IRIs under a namespace you control. Deprecate terms instead of renaming or deleting them.
- Test subclasses with "every", keep individuals out of the class tree, and declare disjoint siblings.
- Treat rdfs:domain and rdfs:range as inference rules, and check data with SHACL.
- Model a relationship with attributes as its own class (the n-ary relation pattern).
- Layer modules as core, domain, and application, and keep instance data out of the ontology.

## Release checklist

- The reasoner finds no inconsistency and no unsatisfiable class.
- Every class and property has a label and a definition.
- Sample data passes the SHACL shapes.
- Every competency query returns its expected answer.
- The release has an owl:versionIRI, a changelog, and generated documentation.

## Documentation

- [Ontology Development 101](https://protege.stanford.edu/publications/ontology_development/ontology101.pdf)
- [ROBOT](https://robot.obolibrary.org/)
- [Defining n-ary relations](https://www.w3.org/TR/swbp-n-aryRelations/)
- [Test and monitor a Genie Agent](https://docs.databricks.com/aws/en/genie-agents/monitor)
