import type { Walkthrough } from './types.ts';

export const walkthrough: Walkthrough = {
  slug: 'ontology-design',
  area: 'Semantics & Ontology Guides',
  title: 'Ontology design best practices',
  intro:
    'This guide covers the design problems that stall ontology projects, such as no agreed scope, terms nobody defined, identifiers that changed, and axioms that infer the wrong thing. It also covers the practices that keep an ontology small, correct, and stable: start from competency questions, reuse published vocabularies, name and define every term, model with a few proven rules and patterns, and run the ontology like code. The examples use RDF and OWL in Turtle, and the last section shows how the same practices apply to Genie Ontology.',
  businessValue: {
    summary:
      'A well-designed ontology stays useful as the business changes. People can find and trust its terms, systems can depend on its identifiers, and each change is tested before it reaches an application or an agent.',
    outcomes: [
      {
        title: 'Scoped by real questions',
        body: 'Competency questions written up front become tests, so the ontology is judged by the questions it answers, not by how many classes it has.',
      },
      {
        title: 'Lower cost of change',
        body: 'Permanent identifiers, versioned releases, and deprecation let consumers upgrade on their own schedule instead of breaking when a term is renamed.',
      },
      {
        title: 'Fewer silent errors',
        body: 'A reasoner, SHACL shapes, and competency queries run on every change and catch contradictions and bad data before release.',
      },
      {
        title: 'Faster agreement across teams',
        body: 'Written definitions and reused industry vocabularies settle what a term means once, instead of in every project.',
      },
    ],
  },
  shortVersion: [
    {
      title: 'Start from competency questions.',
      body: 'Write the questions the ontology must answer before you model anything. They set the scope and become the tests.',
    },
    {
      title: 'Reuse before you invent.',
      body: 'Take classes and properties from published ontologies, and map your own terms to them where the meaning differs.',
    },
    {
      title: 'Name and define every term.',
      body: 'Use one naming convention, and give each class and property a label, a written definition, and its synonyms.',
    },
    {
      title: 'Never change an identifier.',
      body: 'An IRI is permanent. Deprecate a term and point to its replacement instead of renaming or deleting it.',
    },
    {
      title: 'Model only what you will use.',
      body: 'Each axiom should support a competency question, an inference, or a check. Extra axioms add reasoning cost and surprise inferences.',
    },
    {
      title: 'Run the ontology like code.',
      body: 'Keep it in Git, review every change, and run the reasoner, SHACL shapes, and competency queries in CI before each release.',
    },
  ],
  prerequisites: [
    {
      slug: 'ontology-deep-dive',
      title: 'Ontologies deep dive: RDF, OWL, and the wider landscape',
      why: 'This guide uses RDF, OWL, and SHACL terms, and several practices follow from OWL’s open-world reasoning.',
    },
  ],
  sections: [
    {
      id: 'lifecycle',
      heading: 'Design in a loop, not in one pass',
      prose:
        'Established methods such as Ontology Development 101, METHONTOLOGY, and NeOn agree on the same loop: scope the ontology, reuse what exists, model a thin slice, test it, publish a version, and take change requests. Each pass adds a few competency questions, not a whole domain.',
      diagram: {
        type: 'flow',
        title: 'Ontology design loop',
        description:
          'Scope and competency questions lead to reuse and alignment, then to modeling a thin slice, then to tests with a reasoner, SHACL, and competency queries. A tested slice is published as a version, and governed change requests feed the next modeling pass.',
        nodes: [
          {
            id: 'scope',
            label: 'Scope',
            sub: 'competency questions',
            col: 0,
            row: 0,
            domain: 'neutral',
            icon: 'users',
            detail:
              'Who uses the ontology, which applications or agents consume it, what is out of scope, and the questions it must answer.',
          },
          {
            id: 'reuse',
            label: 'Reuse and align',
            sub: 'published ontologies',
            col: 1,
            row: 0,
            domain: 'data',
            icon: 'data-search',
            detail:
              'Search existing ontologies for the concepts in the questions, and take or map their terms before creating new ones.',
          },
          {
            id: 'model',
            label: 'Model a thin slice',
            sub: 'terms and definitions',
            col: 2,
            row: 0,
            kind: 'highlight',
            domain: 'governance',
            icon: 'data-model',
            detail: 'Only the classes, properties, labels, and definitions the current questions need.',
          },
          {
            id: 'test',
            label: 'Test',
            sub: 'reasoner, SHACL, queries',
            col: 3,
            row: 0,
            kind: 'gate',
            domain: 'governance',
            icon: 'checklist',
            detail:
              'The ontology is consistent, no class is unsatisfiable, sample data passes the shapes, and each competency query returns its expected answer.',
          },
          {
            id: 'publish',
            label: 'Publish a version',
            sub: 'versionIRI, changelog',
            col: 3,
            row: 1,
            kind: 'store',
            domain: 'orchestration',
            icon: 'workflow',
            detail:
              'A tagged release with a version IRI, generated documentation, and a changelog that says what breaks.',
          },
          {
            id: 'govern',
            label: 'Govern change',
            sub: 'requests, deprecation',
            col: 2,
            row: 1,
            domain: 'neutral',
            icon: 'list',
            detail:
              'Change requests arrive with the question or example that motivates them, and owners approve meaning before modeling starts.',
          },
        ],
        edges: [
          { from: 'scope', to: 'reuse' },
          { from: 'reuse', to: 'model' },
          { from: 'model', to: 'test' },
          { from: 'test', to: 'publish' },
          { from: 'publish', to: 'govern' },
          { from: 'govern', to: 'model', label: 'next slice', dashed: true },
        ],
        legend: [
          { kind: 'highlight', label: 'Modeling' },
          { kind: 'gate', label: 'Release gate' },
          { kind: 'dashed', label: 'Next pass' },
        ],
      },
      steps: [
        {
          title: 'Scope it in one paragraph',
          body: 'Name the users, the applications or agents that will read the ontology, the domain it covers, and what is out of scope. A scope nobody can state in a paragraph is too broad for the first release.',
        },
        {
          title: 'Write the competency questions',
          body: 'Collect 10 to 30 questions in the words domain experts use, and agree on the expected answer to each over a small sample dataset.',
        },
        {
          title: 'Reuse, then model the gaps',
          body: 'Find existing terms for the concepts in the questions, and model only what is missing. Stop when the current questions can be answered.',
        },
        {
          title: 'Test, publish, and repeat',
          body: 'Run the tests, release a version with a changelog, and plan the next slice from the change requests and the questions still open.',
        },
      ],
      links: [
        {
          label: 'Ontology Development 101 (Noy and McGuinness)',
          url: 'https://protege.stanford.edu/publications/ontology_development/ontology101.pdf',
        },
      ],
    },
    {
      id: 'competency-questions',
      heading: 'Turn competency questions into tests',
      prose:
        'A competency question is a question the ontology must be able to answer, written before the model exists. It keeps the scope honest, because a class or property that no question needs is a candidate to leave out. Written as a query with an expected answer, each question becomes a regression test.',
      points: [
        {
          strong: 'Use the experts’ words.',
          text: 'Write questions such as which courses have no instructor assigned for next term, not questions phrased in class and property names you have not designed yet.',
        },
        {
          strong: 'Cover structure and data.',
          text: 'Some questions ask what kinds of things exist, such as which kinds of credentials the institution awards. Others ask about the data, such as which students have not registered for next term. You need both.',
        },
        {
          strong: 'Fix the expected answer.',
          text: 'Agree on the rows each question should return over a small sample dataset, so a test can fail.',
        },
        {
          strong: 'Keep the list current.',
          text: 'When the scope changes, add, rewrite, or retire questions first. The list is the contract between domain experts and modelers.',
        },
      ],
      examples: [
        {
          label: 'A competency question as a SPARQL test',
          language: 'sparql',
          code: `# Which students take a course offered outside their major's department?
PREFIX ex: <https://example.org/>

SELECT ?student ?course WHERE {
  ?student ex:enrolledIn ?course ;
           ex:hasMajor   ?major .
  ?major   ex:offeredBy  ?majorDept .
  ?course  ex:offeredBy  ?courseDept .
  FILTER (?majorDept != ?courseDept)
}`,
          notes: [
            'Store the expected rows next to the query and compare them in CI.',
            'If no query can express the question, the ontology is missing a class or property.',
          ],
        },
      ],
    },
    {
      id: 'reuse',
      heading: 'Reuse published ontologies, and map instead of copying',
      prose:
        'Before you create a term, search catalogs such as Linked Open Vocabularies, BioPortal, and the OBO Foundry, and check the industry ontologies in your field, such as FIBO for finance or SNOMED CT for clinical terms. Reused terms carry definitions that other organizations already agreed on, and they make your data easier to exchange.',
      options: {
        caption: 'Ways to reuse another ontology',
        rows: [
          {
            option: 'Import the whole ontology (owl:imports)',
            when: 'You need most of the ontology and want to reason with its axioms.',
            tradeoffs:
              'Everything is available, but you inherit its size, its axioms, and its release schedule. A large import slows reasoning and can add inferences you did not expect.',
          },
          {
            option: 'Extract a module (MIREOT or ROBOT extract)',
            when: 'You need a handful of terms from a large ontology.',
            tradeoffs:
              'Small and fast, and it keeps the original IRIs, so data stays compatible. You must refresh the extract when the source publishes a new release.',
          },
          {
            option: 'Map your own terms (SKOS or OWL mappings)',
            when: 'You must keep local terms, or the meanings are close but not identical.',
            tradeoffs:
              'Loose coupling that survives changes on either side. owl:equivalentClass is a strong logical claim that pulls the other ontology’s axioms into reasoning, so use skos:exactMatch or skos:closeMatch when the match is approximate.',
          },
        ],
        recommendation:
          'Extract the terms you need from established ontologies and keep their IRIs. Use SKOS mappings for close but inexact matches, and import a whole ontology only when you reason with most of it.',
      },
      points: [
        {
          strong: 'Choose an upper ontology on purpose.',
          text: 'An upper ontology supplies top-level classes such as object, process, and role. BFO is common in science and the OBO Foundry, and gist is a small upper ontology aimed at business. A small application ontology can skip one, but aligning several domain ontologies is easier with a shared upper layer.',
        },
        {
          strong: 'Check the license and maintenance.',
          text: 'Reuse an ontology that states a license and still publishes releases. An abandoned vocabulary becomes your maintenance burden.',
        },
      ],
      links: [
        { label: 'Linked Open Vocabularies', url: 'https://lov.linkeddata.es/' },
        { label: 'BioPortal', url: 'https://bioportal.bioontology.org/' },
        { label: 'OBO Foundry', url: 'https://obofoundry.org/' },
        { label: 'Basic Formal Ontology', url: 'https://bfo-ontology.github.io/' },
        { label: 'gist', url: 'https://github.com/semanticarts/gist' },
      ],
    },
    {
      id: 'naming',
      heading: 'Name, label, and define every term',
      prose:
        'People judge an ontology by its names and definitions, so keep the identifier, the human label, and the definition as separate pieces of metadata on every term.',
      points: [
        {
          strong: 'Pick one naming convention.',
          text: 'Classes are singular nouns in UpperCamelCase, such as Student or CourseSection. Properties are lowerCamelCase verb phrases that read as a sentence, such as enrolledIn, offeredBy, or taughtBy.',
        },
        {
          strong: 'Keep labels apart from identifiers.',
          text: 'Give each term one rdfs:label or skos:prefLabel per language, and list synonyms and acronyms as skos:altLabel. Search and AI assistants match on labels, not IRIs.',
        },
        {
          strong: 'Define with genus and differentia.',
          text: 'Name the parent class, then what sets this class apart. For example, a Student is a Person who is admitted to and enrolled in a program at the institution. Avoid circular definitions such as a student is someone who studies.',
        },
        {
          strong: 'One concept per class.',
          text: 'A class such as StudentsAndAlumni merges two concepts. Create two classes, with a shared parent if you need one.',
        },
        {
          strong: 'Use a namespace you will always control.',
          text: 'Mint IRIs under a domain your organization owns, or under a permanent URL service such as w3id.org, so they survive a website move.',
        },
      ],
      examples: [
        {
          label: 'A fully described class',
          language: 'turtle',
          code: `@prefix ex:      <https://example.org/> .
@prefix owl:     <http://www.w3.org/2002/07/owl#> .
@prefix rdfs:    <http://www.w3.org/2000/01/rdf-schema#> .
@prefix skos:    <http://www.w3.org/2004/02/skos/core#> .
@prefix dcterms: <http://purl.org/dc/terms/> .

ex:Student a owl:Class ;
  rdfs:subClassOf ex:Person ;
  rdfs:label      "Student"@en ;
  skos:altLabel   "Learner"@en, "Enrolled student"@en ;
  skos:definition "A person who is admitted to and enrolled in a program at the institution."@en ;
  dcterms:source  <https://example.org/policies/enrollment> ;
  rdfs:isDefinedBy <https://example.org/ontology/core> .`,
          notes: [
            'The definition names the parent class (person) and what sets a student apart (admission and enrollment in a program).',
          ],
        },
      ],
      options: {
        caption: 'Readable or opaque identifiers',
        rows: [
          {
            option: 'Readable IRIs, such as ex:Student',
            when: 'A small business ontology in one language, with names that are unlikely to change.',
            tradeoffs:
              'Easy to read in data, queries, and code. When the business renames a concept, you either keep a misleading IRI or deprecate it and mint a new one.',
          },
          {
            option: 'Opaque IRIs, such as ex:C000123',
            when: 'A large, long-lived, or multilingual ontology, such as the Gene Ontology with IDs like GO:0008150.',
            tradeoffs:
              'Stable when labels change and neutral across languages. Raw data and queries are hard to read without tools that show labels.',
          },
        ],
        recommendation:
          'Use readable IRIs for small business ontologies and opaque IRIs for large or long-lived ones. Either way, the IRI is permanent and the label carries the human name.',
      },
      links: [
        { label: 'SKOS reference', url: 'https://www.w3.org/TR/skos-reference/' },
        { label: 'w3id.org permanent identifiers', url: 'https://w3id.org/' },
      ],
    },
    {
      id: 'modeling',
      heading: 'Modeling rules that prevent the common mistakes',
      prose:
        'A few rules catch most modeling errors. Several of them exist because an OWL reasoner uses axioms to infer new facts and does not check data against them.',
      points: [
        {
          strong: 'Test every subclass with every.',
          text: 'Every Undergraduate is a Student, so Undergraduate is a subclass of Student. Every Classroom is a Building is false, because a classroom is part of a building. Use a part-whole property instead of rdfs:subClassOf.',
        },
        {
          strong: 'Keep instances out of the class tree.',
          text: 'Fall 2026 is an individual of the class Term, not a subclass of it. Ask whether the thing can have instances of its own. If it cannot, it is an individual.',
        },
        {
          strong: 'Domain and range infer; they do not check.',
          text: 'If taughtBy has the domain CourseSection, anything that is taughtBy someone is inferred to be a CourseSection. Overly specific domains and ranges cause wrong inferences, and several rdfs:domain statements mean the subject belongs to every listed class, not any of them. Keep domains and ranges general, use owl:unionOf for either-or, and check data with SHACL.',
        },
        {
          strong: 'Declare disjoint siblings.',
          text: 'If Course and Program cannot overlap, say so with owl:disjointWith. Without it, a reasoner cannot catch an individual typed as both. Leave Student and Employee open to overlap, because a student worker is both.',
        },
        {
          strong: 'Assert a simple tree and let the reasoner build the rest.',
          text: 'Give each class one asserted parent where you can, and define classes such as TransferStudent with restrictions so the reasoner infers extra parents. A hand-maintained web of multiple parents is hard to keep correct.',
        },
        {
          strong: 'Make a relationship a thing when it has attributes.',
          text: 'A grade and a term describe the enrollment, not the student or the course section. Model an Enrollment class, the n-ary relation pattern. RDF 1.2 triple terms suit lighter annotations on a single statement, such as its source or confidence.',
        },
        {
          strong: 'Use controlled values, not free text.',
          text: 'When a property takes a value from a fixed list, such as enrolled, on leave, or withdrawn, model the values as individuals or SKOS concepts so they can carry labels and definitions.',
        },
        {
          strong: 'Keep application details out of the core.',
          text: 'Screen labels, report layouts, and temporary project codes belong in an application module, not in the shared ontology.',
        },
      ],
      examples: [
        {
          label: 'How a narrow domain causes a wrong inference',
          language: 'turtle',
          code: `@prefix ex:   <https://example.org/> .
@prefix owl:  <http://www.w3.org/2002/07/owl#> .
@prefix rdfs: <http://www.w3.org/2000/01/rdf-schema#> .

ex:taughtBy  rdfs:domain ex:CourseSection ;
             rdfs:range  ex:Instructor .
ex:Workshop  owl:disjointWith ex:CourseSection .

ex:writingWorkshop  a ex:Workshop ;
                    ex:taughtBy ex:drLee .
# A reasoner infers ex:writingWorkshop is a CourseSection, which contradicts the disjointness.`,
          notes: [
            'The data is fine; the domain is too narrow. Widen it, for example to a shared parent of CourseSection and Workshop, such as LearningActivity.',
          ],
        },
        {
          label: 'The n-ary relation pattern for an enrollment',
          language: 'turtle',
          code: `@prefix ex: <https://example.org/> .

ex:enrollment42 a ex:Enrollment ;
  ex:student ex:maria ;
  ex:section ex:bio101Fall2026 ;
  ex:term    ex:fall2026 ;
  ex:grade   "A-" .`,
          notes: ['A plain ex:maria ex:enrolledIn ex:bio101 triple has nowhere to hold the term or the grade.'],
        },
      ],
      links: [
        { label: 'Defining n-ary relations (W3C note)', url: 'https://www.w3.org/TR/swbp-n-aryRelations/' },
        {
          label: 'Simple part-whole relations in OWL (W3C draft)',
          url: 'https://www.w3.org/2001/sw/BestPractices/OEP/SimplePartWhole/',
        },
        { label: 'Value partitions and value sets (W3C note)', url: 'https://www.w3.org/TR/swbp-specified-values/' },
      ],
    },
    {
      id: 'modules',
      heading: 'Split into modules and version every release',
      prose:
        'One large file becomes a bottleneck for reviews, reasoning, and ownership. Split the ontology into layers with imports that flow one way, keep instance data out of the ontology files, and publish versions consumers can pin.',
      points: [
        {
          strong: 'Layer the modules.',
          text: 'A core module holds shared concepts such as Person, Organization, and Term. Domain modules such as Academics or Financial Aid import the core, and application modules import the domains they need. Nothing imports upward.',
        },
        {
          strong: 'Keep the schema apart from the data.',
          text: 'The ontology holds classes, properties, and the few individuals that define controlled values. Instance data lives in the data platform and is loaded or mapped at query time.',
        },
        {
          strong: 'Version with meaning.',
          text: 'Give each release an owl:versionIRI. Raise the major version when a term is removed or changes meaning, the minor version for additions, and the patch version for label and definition fixes.',
        },
        {
          strong: 'Deprecate, then remove much later.',
          text: 'Mark a retired term with owl:deprecated and point to its replacement with dcterms:isReplacedBy. Keep it for at least one major version so consumers can migrate.',
        },
      ],
      examples: [
        {
          label: 'Ontology header and a deprecated term',
          language: 'turtle',
          code: `@prefix ex:      <https://example.org/> .
@prefix owl:     <http://www.w3.org/2002/07/owl#> .
@prefix rdfs:    <http://www.w3.org/2000/01/rdf-schema#> .
@prefix dcterms: <http://purl.org/dc/terms/> .

<https://example.org/ontology/academics> a owl:Ontology ;
  dcterms:title    "Academics ontology"@en ;
  dcterms:license  <https://creativecommons.org/licenses/by/4.0/> ;
  owl:versionIRI   <https://example.org/ontology/academics/2.1.0> ;
  owl:versionInfo  "2.1.0" ;
  owl:imports      <https://example.org/ontology/core> .

ex:Freshman a owl:Class ;
  owl:deprecated       true ;
  dcterms:isReplacedBy ex:FirstYearStudent ;
  rdfs:comment         "Deprecated in 2.0.0. Use FirstYearStudent."@en .`,
        },
      ],
    },
    {
      id: 'testing',
      heading: 'Run the ontology like code',
      prose:
        'An ontology change can break inferences far from the edited term, so review alone is not enough. Keep the files in Git and run the same checks on every pull request.',
      steps: [
        {
          title: 'Store the source in Git',
          body: 'Keep each module in a text format such as Turtle, normalized by a tool so diffs show only real changes.',
        },
        {
          title: 'Review meaning and modeling separately',
          body: 'A domain expert approves the definition, and an ontology engineer approves the axioms. A pull request cites the competency question or example that motivates it.',
        },
        {
          title: 'Reason on every change',
          body: 'Fail the build when the ontology is inconsistent or a class is unsatisfiable, meaning it can have no instances.',
          code: 'robot reason --reasoner ELK --input academics.ttl --output academics-reasoned.ttl',
        },
        {
          title: 'Check the metadata and the data',
          body: 'Run a quality report, SPARQL checks that must return no rows, such as classes without a definition, and SHACL shapes over sample data.',
          code: `robot report --input academics.ttl --output report.tsv
robot verify --input academics.ttl --queries tests/missing-definitions.rq --output-dir results/`,
        },
        {
          title: 'Run the competency queries',
          body: 'Compare each query’s rows with the expected answer. A change that breaks a question needs a new version number or a fix.',
        },
        {
          title: 'Scan for pitfalls and publish documentation',
          body: 'Tools such as OOPS! list common modeling pitfalls, and Widoco generates HTML documentation for each release.',
        },
      ],
      examples: [
        {
          label: 'A SHACL shape that requires a label and a definition on every class',
          language: 'turtle',
          code: `@prefix ex:   <https://example.org/> .
@prefix owl:  <http://www.w3.org/2002/07/owl#> .
@prefix rdfs: <http://www.w3.org/2000/01/rdf-schema#> .
@prefix sh:   <http://www.w3.org/ns/shacl#> .
@prefix skos: <http://www.w3.org/2004/02/skos/core#> .

ex:ClassMetadataShape a sh:NodeShape ;
  sh:targetClass owl:Class ;
  sh:property [ sh:path rdfs:label ;      sh:minCount 1 ] ;
  sh:property [ sh:path skos:definition ; sh:minCount 1 ] .`,
          notes: ['Validate the ontology file itself with this shape, for example with pySHACL in a CI job.'],
        },
      ],
      links: [
        { label: 'ROBOT', url: 'https://robot.obolibrary.org/' },
        { label: 'OOPS! pitfall scanner', url: 'https://oops.linkeddata.es/' },
        { label: 'Widoco', url: 'https://github.com/dgarijo/Widoco' },
        { label: 'pySHACL', url: 'https://github.com/RDFLib/pySHACL' },
      ],
    },
    {
      id: 'governance',
      heading: 'Govern it like a product',
      prose:
        'Without owners, an ontology drifts. Definitions go stale, and teams add near-duplicate terms. Give it the same ownership and release discipline as a shared data product.',
      points: [
        {
          strong: 'Name an owner per module.',
          text: 'One accountable owner and a small editorial group per module. Domain experts own meaning, and ontology engineers own modeling.',
        },
        {
          strong: 'Take change requests in the open.',
          text: 'Use an issue template that asks for the competency question, an example, and the consumers affected.',
        },
        {
          strong: 'Publish a release cadence and a changelog.',
          text: 'Consumers plan upgrades around a schedule and need to know what breaks in each version.',
        },
        {
          strong: 'Measure use.',
          text: 'Track which terms appear in data, queries, and agent answers. Deprecate terms nobody uses, and look hard at questions no term answers.',
        },
      ],
    },
    {
      id: 'databricks',
      heading: 'Apply the same practices to Genie Ontology',
      prose:
        'Genie Ontology uses Unity Catalog objects rather than OWL files, but the design practices carry over. If your organization keeps an OWL ontology or SKOS taxonomy, it can seed Page definitions, synonyms, and the domain tree.',
      table: {
        caption: 'Design practice and its Genie Ontology counterpart',
        columns: ['Practice', 'In Genie Ontology'],
        rows: [
          [
            'Competency questions as tests',
            'Genie benchmarks: business questions with the SQL that returns the right answer, scored before and after each change.',
          ],
          ['Scope and modules', 'Domains and subdomains, each with a curator group responsible for the branch.'],
          [
            'Labels, definitions, and synonyms',
            'Pages with an owner, description, and synonyms, plus synonyms on metric view measures and dimensions.',
          ],
          ['Calculations', 'Metric view measures, so each KPI has one governed definition.'],
          ['Reuse a published ontology', 'Seed Page definitions, synonyms, and the domain tree from it.'],
          [
            'Deprecate, do not delete',
            'Certify the Pages and assets you vouch for, and deprecate the ones consumers should stop using.',
          ],
          [
            'Run it like code',
            'Keep metric views and Genie Agents in bundles under Git, and rerun benchmarks after each change.',
          ],
        ],
      },
      links: [
        { label: 'Genie Ontology', url: 'https://docs.databricks.com/aws/en/genie/genie-ontology' },
        { label: 'Test and monitor a Genie Agent', url: 'https://docs.databricks.com/aws/en/genie-agents/monitor' },
        { label: 'Domains and subdomains', url: 'https://docs.databricks.com/aws/en/uc-semantics/domains' },
        { label: 'Pages', url: 'https://docs.databricks.com/aws/en/uc-semantics/pages' },
        { label: 'Metric views', url: 'https://docs.databricks.com/aws/en/uc-semantics/metric-views' },
        {
          label: 'Certify or deprecate data',
          url: 'https://docs.databricks.com/aws/en/data-governance/unity-catalog/certify-deprecate-data',
        },
      ],
    },
  ],
  related: [
    { slug: 'ontology-deep-dive', title: 'Ontologies deep dive: RDF, OWL, and the wider landscape' },
    { slug: 'ontology', title: 'Databricks Ontology best practices' },
    { slug: 'pages', title: 'Databricks Pages' },
  ],
};
