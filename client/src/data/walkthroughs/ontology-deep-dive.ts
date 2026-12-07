import type { Walkthrough } from './types.ts';

export const walkthrough: Walkthrough = {
  slug: 'ontology-deep-dive',
  area: 'Semantics & Ontology Guides',
  title: 'Ontologies deep dive: RDF, OWL, and the wider landscape',
  intro:
    'Ontology means different things to a knowledge engineer, a graph database vendor, and a BI team. This guide explains the classic semantic web model of ontologies, RDF, and OWL, how OWL reasoning behaves in practice, the standards and tools around it, and how property graphs, semantic layers, operational ontology platforms, and Genie Ontology compare. Use it to choose the right approach, and read the Databricks Ontology best practices guide for building Genie Ontology itself.',
  businessValue: {
    summary:
      'Knowing what each kind of ontology is for keeps a team from buying or building the wrong one, such as a reasoner when it needed governed KPIs, or a semantic layer when it needed to exchange data with partners on a shared vocabulary.',
    outcomes: [
      {
        title: 'Clear vocabulary in design reviews',
        body: 'Architects, data stewards, and vendors mean the same thing when they say ontology, triple, reasoner, or semantic layer.',
      },
      {
        title: 'The right tool for each job',
        body: 'Inference and data exchange go to RDF and OWL, relationship traversal to graphs, and governed metrics and AI answers to the semantic layer and Genie Ontology.',
      },
      {
        title: 'Reuse instead of reinvention',
        body: 'Published ontologies such as schema.org, FIBO, SNOMED CT, and DCAT give a starting vocabulary for definitions, synonyms, and domain structure.',
      },
    ],
  },
  shortVersion: [
    {
      title: 'An ontology is the model.',
      body: 'A shared model of what exists in a domain and how things relate. It goes beyond a taxonomy by adding relationships and constraints.',
    },
    {
      title: 'RDF is the data format.',
      body: 'Facts are written as subject, predicate, object triples, and the triples together form a graph.',
    },
    {
      title: 'OWL is the rule vocabulary.',
      body: 'OWL builds on RDF and RDFS to state disjoint classes, inverse and transitive properties, and cardinality, so a reasoner can infer facts and find contradictions.',
    },
    {
      title: 'Validate with SHACL, infer with OWL.',
      body: 'OWL assumes an open world, so a missing fact is unknown, not an error. Use SHACL when you need data to pass or fail a check.',
    },
    {
      title: 'Ontology is not one product category.',
      body: 'Triple stores, property graphs, semantic layers, and operational platforms all use the word. They solve different problems.',
    },
    {
      title: 'On Databricks, start with Genie Ontology.',
      body: 'Use it for business meaning, KPIs, and AI answers. Bring in RDF tooling or a graph engine only when you need inference, standard data exchange, or graph traversal.',
    },
  ],
  prerequisites: [
    {
      slug: 'ontology',
      title: 'Databricks Ontology best practices',
      why: 'The last sections compare the wider landscape with Genie Ontology, so it helps to know its layers first.',
    },
  ],
  sections: [
    {
      id: 'concepts',
      heading: 'Ontology, RDF, and OWL in plain terms',
      prose:
        'These three terms work at different levels. RDF is the data format, the ontology is the conceptual model, and OWL is the vocabulary for expressing richer constraints and relationships. RDF provides the graph foundation, and OWL provides the formal semantics that automated inference needs.',
      table: {
        caption: 'The short version',
        columns: ['Term', 'What it is'],
        rows: [
          ['Ontology', 'A shared model of what exists in a domain and how those things relate.'],
          [
            'RDF (Resource Description Framework)',
            'A standard way to write facts as subject, predicate, object triples, which together form a graph.',
          ],
          [
            'RDFS (RDF Schema)',
            'Basic modeling on top of RDF: classes, subclasses, and the domain and range of a property. It cannot express disjointness or cardinality.',
          ],
          [
            'OWL (Web Ontology Language)',
            'A richer language built on RDF and RDFS for defining ontology rules, so a reasoner can infer facts and detect contradictions.',
          ],
        ],
      },
      points: [
        {
          strong: 'An ontology answers three questions.',
          text: 'What kinds of things exist, such as Student, Course, and Department. How they relate, such as a student enrolls in a course. What constraints apply, such as every course belongs to exactly one department.',
        },
        {
          strong: 'It is more than a taxonomy.',
          text: 'A taxonomy says an undergraduate is a student. An ontology can also say a course has enrolled students, a department has a chair, and a student cannot be a course.',
        },
        {
          strong: 'RDF writes each fact as a triple.',
          text: 'In Maria enrolls in BIO 101, Maria is the subject, enrolls in is the predicate, and BIO 101 is the object. Subjects and objects become nodes, and predicates become edges. URIs identify resources without ambiguity, and literals hold values such as names, numbers, and dates.',
        },
        {
          strong: 'OWL adds rules a reasoner can use.',
          text: 'OWL can say Student and Course are disjoint, enrolledIn is the inverse of hasEnrollee, every course has exactly one department, isPartOf is transitive, and a course’s instructor must be a faculty member. If the data says Maria is both a student and a course, the reasoner flags an inconsistency.',
        },
        {
          strong: 'Together they form a pipeline.',
          text: 'Define the student and course ontology in OWL, store the individual facts as RDF, and run a reasoner to validate the model and derive relationships nobody wrote down.',
        },
      ],
      examples: [
        {
          label: 'RDF triples in Turtle syntax',
          language: 'turtle',
          code: `@prefix ex:  <https://example.org/> .
@prefix rdf: <http://www.w3.org/1999/02/22-rdf-syntax-ns#> .

ex:maria   rdf:type      ex:Student .
ex:maria   ex:enrolledIn ex:bio101 .
ex:bio101  ex:title      "Introduction to Biology" .`,
          notes: [
            'Each line is one fact: subject, predicate, object.',
            'ex:maria and ex:bio101 are URIs, and "Introduction to Biology" is a literal.',
          ],
        },
        {
          label: 'OWL rules over the same vocabulary',
          language: 'turtle',
          code: `@prefix ex:   <https://example.org/> .
@prefix owl:  <http://www.w3.org/2002/07/owl#> .
@prefix rdfs: <http://www.w3.org/2000/01/rdf-schema#> .

ex:Student    a owl:Class ; owl:disjointWith ex:Course .
ex:Course     a owl:Class .

ex:enrolledIn a owl:ObjectProperty ;
              rdfs:domain ex:Student ;
              rdfs:range  ex:Course ;
              owl:inverseOf ex:hasEnrollee .

ex:isPartOf   a owl:TransitiveProperty .`,
          notes: [
            'disjointWith lets a reasoner flag anything typed as both a Student and a Course.',
            'inverseOf means ex:maria ex:enrolledIn ex:bio101 also implies ex:bio101 ex:hasEnrollee ex:maria.',
            'TransitiveProperty means that if a section is part of a course and the course is part of a program, the section is part of the program.',
          ],
        },
      ],
      links: [
        { label: 'W3C RDF 1.1 Primer', url: 'https://www.w3.org/TR/rdf11-primer/' },
        { label: 'W3C RDF Schema 1.1', url: 'https://www.w3.org/TR/rdf-schema/' },
        { label: 'W3C OWL 2 Primer', url: 'https://www.w3.org/TR/owl2-primer/' },
        { label: 'RDF 1.1 Turtle', url: 'https://www.w3.org/TR/turtle/' },
      ],
    },
    {
      id: 'reasoning',
      heading: 'How OWL reasoning behaves in practice',
      prose:
        'OWL was designed for data on the web, where nobody has every fact. That shapes its logic in ways that surprise people who come from databases, and it is why OWL alone does not validate data the way a database constraint does.',
      points: [
        {
          strong: 'Open world: missing is unknown, not false.',
          text: 'If the ontology says every course has exactly one department and BIO 101 has none recorded, a reasoner does not report an error. It concludes BIO 101 has a department that is not yet known.',
        },
        {
          strong: 'No unique name assumption.',
          text: 'Two URIs can refer to the same thing unless you say they differ. If BIO 101 has two departments and the rule says exactly one, a reasoner may infer the two departments are the same instead of flagging a violation. Use owl:differentFrom or owl:AllDifferent when names must be distinct.',
        },
        {
          strong: 'Inconsistency comes from contradictions.',
          text: 'A reasoner reports a problem when facts cannot all be true, such as an individual in two disjoint classes. It does not report data that is merely incomplete.',
        },
        {
          strong: 'Pick a profile to keep reasoning fast.',
          text: 'Full OWL 2 DL reasoning can be expensive. OWL 2 EL suits very large class hierarchies such as SNOMED CT, OWL 2 QL suits answering queries over relational data, and OWL 2 RL suits rule engines inside triple stores.',
        },
      ],
      options: {
        caption: 'RDFS, OWL, or SHACL',
        rows: [
          {
            option: 'RDFS',
            when: 'You need classes, subclasses, and property domains and ranges, and little else.',
            tradeoffs:
              'Simple and supported by every RDF tool. It cannot express disjointness, cardinality, or inverse properties, and it never reports an inconsistency.',
          },
          {
            option: 'OWL 2',
            when: 'You need to infer new facts or catch logical contradictions across sources that each hold part of the picture.',
            tradeoffs:
              'Expressive and standard, with mature reasoners. Open-world logic makes it a poor fit for checking required fields, and reasoning cost grows with expressiveness, so choose a profile.',
          },
          {
            option: 'SHACL',
            when: 'Data must pass or fail checks, such as every course has exactly one department.',
            tradeoffs:
              'Closed-world validation with a machine-readable report of each violation. It checks the data you have and infers nothing new.',
          },
        ],
        recommendation:
          'Model the vocabulary in RDFS or OWL, keep OWL axioms for the inferences you use, and validate data quality with SHACL shapes. With OWL alone, a check for missing data never fails, because the reasoner treats a missing fact as unknown.',
      },
      examples: [
        {
          label: 'A SHACL shape that rejects a course without exactly one department',
          language: 'turtle',
          code: `@prefix ex: <https://example.org/> .
@prefix sh: <http://www.w3.org/ns/shacl#> .

ex:CourseShape a sh:NodeShape ;
  sh:targetClass ex:Course ;
  sh:property [
    sh:path ex:offeredBy ;
    sh:class ex:Department ;
    sh:minCount 1 ;
    sh:maxCount 1 ;
  ] .`,
          notes: ['A course with zero or two departments produces a violation in the validation report.'],
        },
      ],
      links: [
        { label: 'OWL 2 profiles', url: 'https://www.w3.org/TR/owl2-profiles/' },
        { label: 'SHACL', url: 'https://www.w3.org/TR/shacl/' },
      ],
    },
    {
      id: 'stack',
      heading: 'The standards around RDF and OWL',
      prose:
        'RDF and OWL sit in a family of W3C standards. A typical knowledge graph maps relational data into triples, loads them into a triple store, applies an ontology, and serves queries and validation reports.',
      diagram: {
        type: 'flow',
        title: 'From tables to a reasoned knowledge graph',
        description:
          'Relational tables are mapped to RDF triples with R2RML. Triples load into a triple store, where an OWL ontology and a reasoner add inferred facts. SPARQL queries read the graph, and SHACL shapes produce a validation report.',
        nodes: [
          {
            id: 'tables',
            label: 'Source tables',
            sub: 'rows and keys',
            col: 0,
            row: 0,
            kind: 'store',
            domain: 'data',
            icon: 'database',
            detail: 'Relational data, such as Delta tables of students, courses, and departments.',
          },
          {
            id: 'map',
            label: 'Mapping',
            sub: 'R2RML or code',
            col: 1,
            row: 0,
            domain: 'orchestration',
            icon: 'workflow',
            detail: 'R2RML, or a script, turns each row and key into triples with stable URIs.',
          },
          {
            id: 'store',
            label: 'Triple store',
            sub: 'RDF graph',
            col: 2,
            row: 0,
            kind: 'store',
            domain: 'data',
            icon: 'network',
            detail: 'A database built for RDF triples, such as Apache Jena, GraphDB, Stardog, or Amazon Neptune.',
          },
          {
            id: 'reason',
            label: 'Ontology and reasoner',
            sub: 'OWL axioms',
            col: 3,
            row: 0,
            kind: 'highlight',
            domain: 'governance',
            icon: 'data-model',
            detail:
              'OWL classes and properties, plus a reasoner that adds inferred triples and reports contradictions.',
          },
          {
            id: 'sparql',
            label: 'SPARQL queries',
            sub: 'apps and analysts',
            col: 3,
            row: 1,
            kind: 'surface',
            domain: 'apps',
            icon: 'data-search',
            detail: 'The standard query language for RDF, including path queries across relationships.',
          },
          {
            id: 'shacl',
            label: 'SHACL report',
            sub: 'pass or fail',
            col: 2,
            row: 1,
            kind: 'gate',
            domain: 'governance',
            icon: 'checklist',
            detail: 'Shapes check the data with closed-world rules and list each violation.',
          },
        ],
        edges: [
          { from: 'tables', to: 'map' },
          { from: 'map', to: 'store' },
          { from: 'store', to: 'reason' },
          { from: 'reason', to: 'sparql' },
          { from: 'store', to: 'shacl' },
        ],
        legend: [
          { kind: 'highlight', label: 'Ontology layer' },
          { kind: 'gate', label: 'Validation' },
        ],
      },
      table: {
        caption: 'Related W3C standards',
        columns: ['Standard', 'Use'],
        rows: [
          ['SPARQL 1.1', 'Query and update RDF graphs, including property paths and federated queries.'],
          ['SHACL', 'Validate RDF data against shapes with closed-world rules.'],
          [
            'SKOS',
            'Publish taxonomies and thesauri: concepts, broader and narrower terms, and preferred and alternate labels.',
          ],
          ['JSON-LD', 'Write RDF as JSON, commonly used to embed schema.org markup in web pages.'],
          ['R2RML', 'Map relational tables and columns to RDF triples.'],
          ['PROV-O', 'Describe provenance: which activity and agent produced a piece of data.'],
          ['DCAT', 'Describe datasets and data catalogs, used by many government open-data portals.'],
          ['RDF 1.2', 'Adds statements about statements, from RDF-star, so a triple can carry a source or confidence.'],
        ],
      },
      links: [
        { label: 'SPARQL 1.1 overview', url: 'https://www.w3.org/TR/sparql11-overview/' },
        { label: 'SKOS reference', url: 'https://www.w3.org/TR/skos-reference/' },
        { label: 'JSON-LD 1.1', url: 'https://www.w3.org/TR/json-ld11/' },
        { label: 'R2RML', url: 'https://www.w3.org/TR/r2rml/' },
        { label: 'PROV-O', url: 'https://www.w3.org/TR/prov-o/' },
        { label: 'DCAT', url: 'https://www.w3.org/TR/vocab-dcat-3/' },
      ],
    },
    {
      id: 'landscape',
      heading: 'What else exists in the landscape',
      prose:
        'Vendors use the word ontology for several different things, so group the market by the problem each category solves.',
      table: {
        caption: 'Categories and examples',
        columns: ['Category', 'Examples and what they are for'],
        rows: [
          [
            'Triple stores',
            'Apache Jena with Fuseki, Eclipse RDF4J, Ontotext GraphDB, Stardog, AllegroGraph, OpenLink Virtuoso, Oxigraph, and Amazon Neptune. Store RDF and answer SPARQL; many add rule or OWL RL reasoning.',
          ],
          [
            'OWL reasoners',
            'HermiT, Pellet and its fork Openllet, FaCT++, ELK for OWL 2 EL, and RDFox. Classify an ontology, infer facts, and check consistency.',
          ],
          [
            'Ontology and taxonomy editors',
            'Protégé (free, from Stanford), TopBraid EDG, and PoolParty. Author and review OWL ontologies or SKOS taxonomies.',
          ],
          [
            'Property graph databases',
            'Neo4j, TigerGraph, Memgraph, and Amazon Neptune. Nodes and edges carry properties, queried with Cypher, openCypher, Gremlin, or ISO GQL. Strong at traversal and graph algorithms, with no built-in formal semantics.',
          ],
          [
            'Published ontologies',
            'schema.org and Dublin Core for general metadata, FIBO for finance, SNOMED CT and the Gene Ontology for health and life sciences, BFO as a top-level ontology, and DCAT and PROV-O for data catalogs and lineage.',
          ],
          [
            'Operational ontology platforms',
            'Palantir Foundry Ontology and the ontology item in Microsoft Fabric IQ. Model business objects, links, and actions over data so applications and agents can read and change them.',
          ],
          [
            'Semantic layers',
            'Databricks metric views, the dbt Semantic Layer, Cube, AtScale, and Snowflake semantic views. Define measures and dimensions once so BI tools and AI return the same numbers.',
          ],
          [
            'Catalogs and business glossaries',
            'Unity Catalog with domains and Pages, Collibra, Alation, and Atlan. Define terms, owners, and certified assets for people to find and trust data.',
          ],
          [
            'Graph-based retrieval for LLMs',
            'GraphRAG patterns, such as Microsoft GraphRAG and Neo4j GraphRAG. Extract entities and relationships from documents into a graph, then use the graph to ground answers.',
          ],
        ],
      },
      points: [
        {
          strong: 'RDF and property graphs answer different needs.',
          text: 'RDF gives global identifiers, standard vocabularies, and formal semantics for exchanging data across organizations. Property graphs give a simpler model and fast traversal inside one application.',
        },
        {
          strong: 'Semantic layers compute; ontologies describe.',
          text: 'A semantic layer turns a KPI into SQL. An OWL ontology states what a thing is and how it relates to other things. Neither replaces the other.',
        },
        {
          strong: 'Reuse a published ontology before you write one.',
          text: 'Industry ontologies come with definitions that their communities have already reviewed. Borrow their classes, definitions, and synonyms even if you never load them into a triple store.',
        },
      ],
      links: [
        { label: 'Protégé', url: 'https://protege.stanford.edu/' },
        { label: 'Apache Jena', url: 'https://jena.apache.org/' },
        { label: 'GQL standard (ISO/IEC 39075)', url: 'https://www.gqlstandards.org/' },
        { label: 'schema.org', url: 'https://schema.org/' },
        { label: 'FIBO', url: 'https://spec.edmcouncil.org/fibo/' },
        { label: 'Palantir Foundry Ontology', url: 'https://www.palantir.com/docs/foundry/ontology/overview/' },
      ],
    },
    {
      id: 'compare',
      heading: 'Compare the approaches',
      prose: 'Each approach does a few jobs well, so compare them on the job you need done.',
      diagram: {
        type: 'matrix',
        title: 'What each approach does natively',
        description:
          'RDF with OWL and SHACL handles inference, validation, standard exchange, and path queries. Property graphs handle traversal and graph algorithms. Semantic layers handle governed KPIs. Genie Ontology handles governed KPIs, business definitions, and natural-language answers.',
        corner: 'Job ↓ · Approach →',
        columns: ['RDF, OWL, SHACL', 'Property graph', 'Semantic layer', 'Genie Ontology'],
        rows: [
          {
            label: 'Infer new facts',
            cells: [
              { state: 'own', text: 'Reasoner', sub: 'OWL, rules' },
              { state: 'none', text: 'In code', sub: 'queries or algorithms' },
              { state: 'none', text: 'No' },
              { state: 'none', text: 'No', sub: 'learns context instead' },
            ],
          },
          {
            label: 'Check data against rules',
            cells: [
              { state: 'own', text: 'SHACL', sub: 'violation report' },
              { state: 'optional', text: 'Some', sub: 'schema constraints' },
              { state: 'none', text: 'No' },
              {
                state: 'optional',
                text: 'Elsewhere',
                sub: 'pipeline expectations',
                detail:
                  'Data quality checks belong in pipeline expectations and data quality monitoring, not in the ontology.',
              },
            ],
          },
          {
            label: 'Exchange data on standard vocabularies',
            cells: [
              { state: 'own', text: 'Native', sub: 'URIs, published ontologies' },
              { state: 'none', text: 'No standard' },
              { state: 'none', text: 'No' },
              { state: 'optional', text: 'Reuse terms', sub: 'in Pages and synonyms' },
            ],
          },
          {
            label: 'Traverse relationships',
            cells: [
              { state: 'own', text: 'SPARQL paths' },
              { state: 'own', text: 'Native', sub: 'Cypher, GQL' },
              { state: 'none', text: 'Joins only' },
              { state: 'none', text: 'Joins only' },
            ],
          },
          {
            label: 'Governed KPI calculations',
            cells: [
              { state: 'none', text: 'No' },
              { state: 'none', text: 'No' },
              { state: 'own', text: 'Native', sub: 'measures, dimensions' },
              { state: 'own', text: 'Metric views' },
            ],
          },
          {
            label: 'Natural-language answers over governed data',
            cells: [
              { state: 'optional', text: 'Add an LLM', sub: 'text to SPARQL' },
              { state: 'optional', text: 'Add an LLM', sub: 'GraphRAG, text to Cypher' },
              { state: 'optional', text: 'Add an LLM' },
              { state: 'own', text: 'Genie', sub: 'cites Pages' },
            ],
          },
        ],
        legend: [
          { state: 'own', label: 'Native strength' },
          { state: 'optional', label: 'Possible with extra work or another tool' },
          { state: 'none', label: 'Not what it is for' },
        ],
        caption: 'General guidance. Individual products add features beyond their category.',
      },
    },
    {
      id: 'databricks',
      heading: 'Where each fits on Databricks',
      prose:
        'If the goal is for people and agents to agree on business meaning and numbers, Genie Ontology covers it with Unity Catalog objects rather than RDF triples and OWL axioms. Add classic semantic web tools only for the jobs it does not do.',
      options: {
        caption: 'Ontology options with Databricks',
        rows: [
          {
            option: 'Genie Ontology',
            when: 'People and AI agents need shared business definitions, certified sources, and consistent KPIs.',
            tradeoffs:
              'Built into Unity Catalog: domains, Pages, metric views, certification, and curated Genie Agents, with modeled knowledge taking precedence over learned context. It does not run OWL inference or SHACL validation.',
          },
          {
            option: 'Triples in Delta tables',
            when: 'You receive or publish RDF, or want to keep a knowledge graph next to the rest of your governed data.',
            tradeoffs:
              'Store subject, predicate, and object columns in a Delta table under Unity Catalog, parse and serialize with Python libraries such as rdflib or pyoxigraph, and query with SQL joins. You get governance and scale, but no SPARQL endpoint or reasoner.',
          },
          {
            option: 'Graph processing on Spark',
            when: 'You need graph algorithms such as connected components, PageRank, or shortest paths over large edge tables.',
            tradeoffs:
              'GraphFrames runs graph algorithms on DataFrames, so no data leaves the lakehouse. It has no formal semantics and is not a low-latency graph database.',
          },
          {
            option: 'External triple store or graph database',
            when: 'You need SPARQL, OWL reasoning, SHACL, or interactive traversal for an application.',
            tradeoffs:
              'Keep Delta tables as the source and load the graph from them, for example with the Neo4j Connector for Apache Spark or a triple store bulk loader. It adds a second system to secure and keep in sync.',
          },
        ],
        recommendation:
          'Start with Genie Ontology for business semantics. If the organization already maintains an OWL ontology or SKOS taxonomy, use it as the source for Page definitions, synonyms, and the domain tree. Add a triple store or graph engine only when a named requirement needs inference, standard data exchange, or graph traversal.',
      },
      links: [
        { label: 'Genie Ontology', url: 'https://docs.databricks.com/aws/en/genie/genie-ontology' },
        { label: 'Unity Catalog semantics', url: 'https://docs.databricks.com/aws/en/uc-semantics' },
        { label: 'GraphFrames on Databricks', url: 'https://docs.databricks.com/aws/en/integrations/graphframes/' },
        { label: 'Neo4j Connector for Apache Spark', url: 'https://neo4j.com/docs/spark/current/' },
        { label: 'rdflib', url: 'https://rdflib.readthedocs.io/' },
      ],
    },
  ],
  related: [
    { slug: 'ontology-design', title: 'Ontology design best practices' },
    { slug: 'ontology', title: 'Databricks Ontology best practices' },
    { slug: 'pages', title: 'Databricks Pages' },
    { slug: 'metric-views', title: 'Metric views' },
  ],
};
