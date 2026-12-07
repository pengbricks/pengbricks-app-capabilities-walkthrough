import type { Walkthrough } from './types.ts';

export const walkthrough: Walkthrough = {
  slug: 'ontology-templates',
  area: 'Semantics & Ontology Guides',
  title: 'Databricks Ontology examples and templates',
  intro:
    'Copyable templates, worked examples, and reference diagrams for each building block of Genie Ontology: the domain tree, governed tags, Pages, table comments and wikis, metric views, Genie Agent instructions, benchmarks, and certification. Every example uses one Students domain at a university, so you can see how the pieces connect. Replace the names and keep the structure.',
  businessValue: {
    summary:
      'Templates turn ontology guidance into objects teams can copy. Each new domain starts from a proven tag set, Page layout, metric view, and review checklist, so quality stays even as more teams curate.',
    outcomes: [
      {
        title: 'Faster first domain',
        body: 'Teams fill in a template instead of designing each object from scratch, and reviewers know what a finished Page or metric view looks like.',
      },
      {
        title: 'The same structure everywhere',
        body: 'Every domain uses the same tag keys, Page sections, and checklist, so people and Genie meet the same structure wherever they look.',
      },
      {
        title: 'Shorter reviews',
        body: 'A checklist for each object makes certification a quick, repeatable review, because reviewers check the same items every time.',
      },
    ],
  },
  shortVersion: [
    {
      title: 'Build one domain end to end.',
      body: 'Create the Students domain, the Retention rate Page, and its metric view before you copy the pattern to the next domain.',
    },
    {
      title: 'Lead every Page with the definition.',
      body: 'One sentence that separates the term from its neighbors, then what it includes and what it excludes.',
    },
    {
      title: 'Keep calculations in the metric view.',
      body: 'The Page links to the measure. SQL pasted into a Page drifts away from the official number.',
    },
    {
      title: 'Use a short, governed tag set.',
      body: 'Domain tags, a sensitivity tag, and the certification system tag cover most needs. Every extra key needs an owner and a closed list of values.',
    },
    {
      title: 'Write comments for the next analyst.',
      body: 'State the grain, keys, units, code meanings, and caveats. Genie reads table and column descriptions closely.',
    },
    {
      title: 'Certify against a checklist.',
      body: 'Certify a Page or metric view only when the owner, sources, calculation, and benchmarks agree.',
    },
  ],
  prerequisites: [
    {
      slug: 'ontology',
      title: 'Databricks Ontology best practices',
      why: 'That guide explains which layer holds which kind of meaning; this one gives a template for each layer.',
    },
  ],
  sections: [
    {
      id: 'architecture',
      heading: 'Reference architecture: one domain, end to end',
      prose:
        'A good ontology slice connects a business term to the data that computes it and the answer that cites it. In the Students domain below, the Retention rate Page defines the term, the retention_metrics metric view computes it from documented tables, and a curated Genie Agent answers with the metric view. Genie Ontology reads all of it as modeled knowledge, next to the snippets it learns from usage.',
      diagram: {
        type: 'flow',
        title: 'Students domain architecture',
        description:
          'Inside the Students domain, the Retention rate Page links to the retention_metrics metric view, which reads the cohorts and students tables and is used by the Student success analyst Genie Agent. Genie Ontology combines this modeled knowledge with learned knowledge and serves Genie One, Genie Code, and agents connected through MCP.',
        boundaries: [
          {
            label: 'Students domain',
            fromRow: 0,
            toRow: 1,
            fromCol: 0,
            toCol: 2,
            detail:
              'Assets tagged students appear in the domain, and the Page belongs to it. Genie Ontology reads all of it as modeled knowledge, and certification marks the parts the institution vouches for.',
          },
        ],
        nodes: [
          {
            id: 'page',
            label: 'Retention rate',
            sub: 'Page, certified',
            col: 0,
            row: 0,
            domain: 'governance',
            icon: 'list',
            detail:
              'Defines the term in words, with an owner, synonyms, sources, and related assets. Genie One prioritizes it over learned context and cites it.',
          },
          {
            id: 'mv',
            label: 'retention_metrics',
            sub: 'metric view, certified',
            mono: true,
            col: 1,
            row: 0,
            domain: 'governance',
            icon: 'data-model',
            detail:
              'Computes cohort size, retained students, and the retention rate once, with synonyms and formats, for dashboards, SQL, and Genie.',
          },
          {
            id: 'agent',
            label: 'Student success analyst',
            sub: 'Genie Agent, certified',
            col: 2,
            row: 0,
            kind: 'surface',
            domain: 'apps',
            icon: 'gear-maroon',
            detail:
              'A curated agent over the metric view, with short instructions, example SQL, and benchmarks. Genie treats curated agents as authoritative sources.',
          },
          {
            id: 'tables',
            label: 'cohorts, students',
            sub: 'comments, wikis, tags',
            mono: true,
            col: 1,
            row: 1,
            kind: 'store',
            domain: 'data',
            icon: 'database',
            detail:
              'Source tables with table and column comments, a wiki for the table people read directly, and sensitivity and FERPA tags on columns.',
          },
          {
            id: 'ontology',
            label: 'Genie Ontology',
            sub: 'modeled wins conflicts',
            col: 3,
            row: 0,
            kind: 'highlight',
            domain: 'ai',
            icon: 'network',
            detail:
              'Combines modeled knowledge with learned snippets. Modeled knowledge, certified assets, and curated agents take precedence when sources conflict.',
          },
          {
            id: 'learned',
            label: 'Learned knowledge',
            sub: 'snippets from usage',
            col: 3,
            row: 1,
            domain: 'neutral',
            icon: 'data-search',
            detail:
              'Snippets Genie extracts from dashboards, queries, and agents, each with an authority score. Fix a wrong snippet by fixing its source asset.',
          },
          {
            id: 'one',
            label: 'Genie One',
            sub: 'cites the Page',
            col: 4,
            row: 0,
            kind: 'surface',
            domain: 'apps',
            icon: 'users',
            detail:
              'Answers with the Page definition and the metric view measure, and shows the Page as a citation users can open.',
          },
          {
            id: 'code',
            label: 'Genie Code and MCP',
            sub: 'same ontology',
            col: 4,
            row: 1,
            kind: 'surface',
            domain: 'apps',
            icon: 'gear-navy',
            detail:
              'Genie Code, and agents built on other platforms through the Genie One MCP server, search the same ontology with the asker’s permissions.',
          },
        ],
        edges: [
          { from: 'page', to: 'mv', label: 'links to' },
          { from: 'tables', to: 'mv', label: 'source' },
          { from: 'mv', to: 'agent', label: 'used by' },
          { from: 'agent', to: 'ontology', label: 'modeled' },
          { from: 'learned', to: 'ontology' },
          { from: 'ontology', to: 'one' },
          { from: 'ontology', to: 'code' },
        ],
        legend: [
          { kind: 'highlight', label: 'Genie Ontology' },
          { kind: 'store', label: 'Data' },
          { kind: 'surface', label: 'Agents and answers' },
        ],
      },
      points: [
        {
          strong: 'Every object has one job.',
          text: 'The domain says where to look, the Page what the term means, the metric view how it is calculated, and certification which source to trust.',
        },
        {
          strong: 'Link in both directions.',
          text: 'The Page lists the metric view as a related asset, and the measure comment names the Page, so a reader can start from either side.',
        },
        {
          strong: 'Make trust explicit.',
          text: 'Certify the Page, the metric view, and the agent once they agree. Deprecate the old summary table instead of leaving it to compete.',
        },
      ],
      links: [
        { label: 'Genie Ontology', url: 'https://docs.databricks.com/aws/en/genie/genie-ontology' },
        { label: 'Unity Catalog semantics', url: 'https://docs.databricks.com/aws/en/uc-semantics' },
      ],
    },
    {
      id: 'domain-tree',
      heading: 'Domain tree example and domain template',
      prose:
        'Domains sit on governed tags. A subdomain’s tag is its parent’s tag plus its own name, such as students/enrollment, and a tree can go five levels deep. Keep it shallow, and add a subdomain only when it changes who curates it, who uses it, or how people browse.',
      diagram: {
        type: 'flow',
        title: 'Example domain tree',
        description:
          'The Discover page holds four top-level domains: Academics, Students, Finance, and the default General domain. Students has two subdomains, Enrollment and Retention, and Finance has one, Financial aid.',
        nodes: [
          {
            id: 'discover',
            label: 'Discover page',
            sub: 'account-wide',
            col: 2,
            row: 0,
            kind: 'surface',
            domain: 'neutral',
            icon: 'data-search',
            detail:
              'People browse domains on the Discover page and filter search by domain. Domains apply to the whole account, not to one workspace.',
          },
          {
            id: 'academics',
            label: 'Academics',
            sub: 'tag: academics',
            col: 0,
            row: 1,
            domain: 'governance',
            icon: 'list',
            detail:
              'A stable business area with no subdomains yet. Add one only when it changes ownership, audience, or navigation.',
          },
          {
            id: 'students',
            label: 'Students',
            sub: 'tag: students',
            col: 2,
            row: 1,
            domain: 'governance',
            icon: 'list',
            detail:
              'Owned by the student success office. It splits into Enrollment and Retention because different teams curate them.',
          },
          {
            id: 'finance',
            label: 'Finance',
            sub: 'tag: finance',
            col: 3,
            row: 1,
            domain: 'governance',
            icon: 'list',
            detail:
              'Finance curators hold MANAGE DOMAIN on this branch. The Financial aid subdomain has its own business owner.',
          },
          {
            id: 'general',
            label: 'General',
            sub: 'system.general_domain',
            mono: true,
            col: 4,
            row: 1,
            domain: 'neutral',
            icon: 'list',
            detail:
              'The default domain Databricks creates, for content that applies across the organization. It cannot be renamed, deleted, or given subdomains.',
          },
          {
            id: 'enrollment',
            label: 'Enrollment',
            sub: 'tag: students/enrollment',
            col: 1,
            row: 2,
            domain: 'data',
            icon: 'list',
            detail:
              'Tagging an asset students/enrollment does not also tag it students, but the asset still appears on the Students page, its direct parent.',
          },
          {
            id: 'retention',
            label: 'Retention',
            sub: 'tag: students/retention',
            col: 2,
            row: 2,
            domain: 'data',
            icon: 'list',
            detail:
              'A second subdomain of Students. Siblings cannot share a name, and a subdomain has exactly one parent.',
          },
          {
            id: 'aid',
            label: 'Financial aid',
            sub: 'tag: finance/aid',
            col: 3,
            row: 2,
            domain: 'data',
            icon: 'list',
            detail:
              'Assets in Financial aid appear on the Finance page. A deeper level would appear only on its direct parent, not on Finance.',
          },
        ],
        edges: [
          { from: 'discover', to: 'academics' },
          { from: 'discover', to: 'students' },
          { from: 'discover', to: 'finance' },
          { from: 'discover', to: 'general' },
          { from: 'students', to: 'enrollment' },
          { from: 'students', to: 'retention' },
          { from: 'finance', to: 'aid' },
        ],
        caption:
          'Tag names are case sensitive. Display names can differ from tags, and renaming a domain changes only its display name.',
      },
      table: {
        caption: 'Domain template, filled in for Students',
        columns: ['Field', 'Example'],
        rows: [
          ['Governed tag', 'students. Create the tag with the domain; a top-level domain tag cannot contain a slash.'],
          ['Display name', 'Students'],
          ['Subtitle', 'Admissions, enrollment, retention, and completion'],
          [
            'Description',
            'What belongs here, what does not, where to start, and where to ask questions. No personal or sensitive information.',
          ],
          ['Business owner', 'Associate provost for student success'],
          ['Technical owner', 'Institutional research data lead'],
          ['Curators', 'MANAGE DOMAIN for the student data curator group'],
          [
            'Page managers',
            'MANAGE PAGES for the institutional research steward group, after revoking the default grant to All account users',
          ],
          ['Sections', 'Start here, Certified KPIs, and Dashboards, each published from Edit Sections'],
        ],
      },
      examples: [
        {
          label: 'The same domain as code with Terraform',
          language: 'hcl',
          code: `# A key-only governed tag for the domain, then the domain itself
resource "databricks_tag_policy" "students" {
  tag_key     = "students"
  description = "Places an asset in the Students domain."
}

resource "databricks_domain" "students" {
  tag_key     = databricks_tag_policy.students.tag_key
  subtitle    = "Admissions, enrollment, retention, and completion"
  description = "Curated student data. Start with the Certified KPIs section."

  icon = {
    name  = "USERS_THREE"
    color = "#1B5E20"
  }
}`,
          notes: [
            'The tag must exist before the domain, and a domain’s tag_key cannot change after creation.',
            'The domains API is in Beta. It does not set display names or page sections, so finish those in the UI.',
          ],
        },
      ],
      points: [
        {
          strong: 'Organize by business area, not by catalog.',
          text: 'A tree that copies catalogs, schemas, or the org chart adds nothing to browsing. Name domains after the areas business users recognize.',
        },
        {
          strong: 'Tag catalogs and schemas, not each table.',
          text: 'Assets inherit a domain tag from their catalog or schema, so new tables land in the right domain when they are created.',
        },
        {
          strong: 'Publish children first.',
          text: 'A subdomain card appears on its parent page only after the parent is republished.',
        },
        {
          strong: 'Keep domain metadata clean.',
          text: 'Domain names, descriptions, and subtitles are replicated globally. Leave out personal and sensitive information.',
        },
      ],
      links: [
        { label: 'Domains and subdomains', url: 'https://docs.databricks.com/aws/en/uc-semantics/domains' },
        {
          label: 'databricks_domain (Terraform)',
          url: 'https://registry.terraform.io/providers/databricks/databricks/latest/docs/resources/domain',
        },
      ],
    },
    {
      id: 'tags',
      heading: 'Governed tag starter set',
      prose:
        'Start with three kinds of governed tags: domain tags, a sensitivity tag, and the certification system tag. Each governed tag has a policy that lists its allowed values and who can assign it. Tag at the catalog or schema level where you can, because everything inside inherits the tag except columns.',
      diagram: {
        type: 'flow',
        title: 'How a governed tag reaches its uses',
        description:
          'A governed tag and its policy are applied to a catalog or schema, and tables and views inside inherit it, which places them in a domain. Columns are tagged one by one, and ABAC policies match on column tags to mask or filter data.',
        nodes: [
          {
            id: 'policy',
            label: 'Governed tag',
            sub: 'allowed values, ASSIGN',
            col: 0,
            row: 0,
            domain: 'governance',
            icon: 'checklist',
            detail:
              'An account-level tag with a policy: the allowed values and who can assign them. An account can have up to 1,000 governed tags, each with up to 500 values.',
          },
          {
            id: 'schema',
            label: 'Catalog or schema',
            sub: 'tagged once',
            col: 1,
            row: 0,
            kind: 'store',
            domain: 'data',
            icon: 'database',
            detail:
              'Tag a catalog or schema once. Tables, views, and volumes inside inherit the tag, and an inherited tag cannot be removed from a single table.',
          },
          {
            id: 'objects',
            label: 'Tables and views',
            sub: 'inherit the tag',
            col: 2,
            row: 0,
            kind: 'store',
            domain: 'data',
            icon: 'database',
            detail:
              'Objects inside the schema carry the tag without a separate assignment, so a new table joins the domain as soon as it is created.',
          },
          {
            id: 'columns',
            label: 'Columns',
            sub: 'tagged one by one',
            col: 2,
            row: 1,
            kind: 'store',
            domain: 'data',
            icon: 'list',
            detail:
              'Columns do not inherit tags. Data Classification applies class tags such as class.email_address, and stewards assign sensitivity tags.',
          },
          {
            id: 'domain',
            label: 'Domain membership',
            sub: 'domain tags',
            col: 3,
            row: 0,
            domain: 'governance',
            icon: 'data-search',
            detail:
              'A domain tag on an asset places it in that domain on the Discover page and in the Domain search filter.',
          },
          {
            id: 'abac',
            label: 'ABAC policies',
            sub: 'row filters, masks',
            col: 3,
            row: 1,
            domain: 'governance',
            icon: 'id-provider',
            detail:
              'Attribute-based access control policies match on governed tags, so one mask applies to every column tagged confidential, including new ones.',
          },
        ],
        edges: [
          { from: 'policy', to: 'schema', label: 'applied to' },
          { from: 'schema', to: 'objects', label: 'inherited' },
          { from: 'objects', to: 'domain' },
          { from: 'policy', to: 'columns', label: 'applied to' },
          { from: 'columns', to: 'abac' },
        ],
      },
      table: {
        caption: 'Starter set of tags',
        columns: ['Tag key', 'Values and use'],
        rows: [
          [
            'Domain tags, such as students and finance',
            'Key only. Places an asset in a domain. Subdomain tags such as students/enrollment are created with the subdomain.',
          ],
          [
            'system.certification_status',
            'System tag with the values certified and deprecated. Marks the assets and Pages to trust or avoid.',
          ],
          [
            'class.*',
            'System tags that Data Classification applies to sensitive columns, such as class.email_address.',
          ],
          ['data_sensitivity', 'public, internal, confidential, restricted. Drives ABAC row filters and column masks.'],
          [
            'ferpa',
            'directory, protected. Marks FERPA directory information, which an institution may release unless a student opts out, apart from protected education records.',
          ],
          ['data_layer', 'bronze, silver, gold. Tells readers which layer of the medallion they are using.'],
          ['refresh_cadence', 'hourly, daily, weekly, monthly. Sets expectations for how fresh a table is.'],
        ],
      },
      examples: [
        {
          label: 'Apply the starter tags with SQL',
          language: 'sql',
          code: `-- Put a whole schema in the Students domain; its tables and views inherit the tag
SET TAG ON SCHEMA main.student_success \`students\`;

-- Put one table in a subdomain
SET TAG ON TABLE main.student_success.applications \`students/enrollment\`;

-- Classify columns for ABAC policies and FERPA handling
SET TAG ON COLUMN main.student_success.students.ssn \`data_sensitivity\` = \`restricted\`;
SET TAG ON COLUMN main.student_success.students.email \`ferpa\` = \`directory\`;

-- Set the layer and refresh cadence on a table
SET TAG ON TABLE main.student_success.cohorts \`data_layer\` = \`gold\`;
SET TAG ON TABLE main.student_success.cohorts \`refresh_cadence\` = \`daily\`;

-- SET TAG fails when the key is already set, so remove it first to change a value
UNSET TAG ON TABLE main.student_success.retention_summary_2019 \`system.certification_status\`;
SET TAG ON TABLE main.student_success.retention_summary_2019 \`system.certification_status\` = \`deprecated\`;`,
          notes: [
            'Applying a governed tag requires APPLY TAG on the object and ASSIGN on the tag.',
            'The same assignments are available in Catalog Explorer and through Terraform.',
          ],
        },
        {
          label: 'Define the sensitivity tag with Terraform',
          language: 'hcl',
          code: `resource "databricks_tag_policy" "data_sensitivity" {
  tag_key     = "data_sensitivity"
  description = "How sensitive the data is. Drives ABAC row filters and column masks."
  values = [
    { name = "public" },
    { name = "internal" },
    { name = "confidential" },
    { name = "restricted" },
  ]
}`,
        },
      ],
      points: [
        {
          strong: 'Name keys plainly.',
          text: 'Use lowercase keys such as data_sensitivity. Keys and values are case sensitive, up to 256 characters, and cannot contain characters such as a period or a slash.',
        },
        {
          strong: 'Keep the values closed.',
          text: 'A governed tag allows up to 500 values, but a short, defined list is what makes a tag useful in policies and search.',
        },
        {
          strong: 'Automate where the rule is clear.',
          text: 'Data Classification tags sensitive columns, automated tag assignment (Beta) certifies, deprecates, or flags missing tags by rule, and tag propagation (Beta) copies tags along lineage.',
        },
        {
          strong: 'Treat tags as public.',
          text: 'Tag keys and values are stored as plain text and replicated globally, so they must not hold personal or sensitive information.',
        },
      ],
      links: [
        { label: 'Governed tags', url: 'https://docs.databricks.com/aws/en/admin/governed-tags' },
        { label: 'SET TAG', url: 'https://docs.databricks.com/aws/en/sql/language-manual/sql-ref-syntax-ddl-set-tag' },
        {
          label: 'Attribute-based access control',
          url: 'https://docs.databricks.com/aws/en/data-governance/unity-catalog/abac/',
        },
      ],
    },
    {
      id: 'page-template',
      heading: 'Page template',
      prose:
        'Every Page has the same structured fields: domain, owner, synonyms, description, a rich-text body, related assets, and sources. A fixed body layout lets readers scan any Page the same way. Genie Code can draft Pages from your documents, or bulk import a glossary as drafts, and you review every draft before it is published.',
      diagram: {
        type: 'flow',
        title: 'Anatomy of a good Page',
        description:
          'The Retention rate Page belongs to the Students domain and draws on the IPEDS definitions as its source. It links to the retention_metrics metric view, the student success dashboard, and the Persistence rate Page as related assets, and Genie One cites it in answers.',
        nodes: [
          {
            id: 'domain',
            label: 'Students domain',
            sub: 'inherits access',
            col: 1,
            row: 0,
            domain: 'governance',
            icon: 'list',
            detail:
              'A Page belongs to exactly one domain or subdomain and inherits its access. Anyone who can access the domain can read its published Pages.',
          },
          {
            id: 'source',
            label: 'IPEDS definitions',
            sub: 'source',
            col: 0,
            row: 1,
            domain: 'neutral',
            icon: 'data-file',
            detail:
              'Sources hold the origin of the definition, such as a policy document, a glossary, or a Databricks asset. Curators check them before certifying.',
          },
          {
            id: 'page',
            label: 'Retention rate',
            sub: 'owner, synonyms, body',
            col: 1,
            row: 1,
            kind: 'highlight',
            domain: 'governance',
            icon: 'list',
            detail:
              'A named owner, real synonyms, a one-sentence description, and a body with the definition, includes, excludes, examples, and nearby terms.',
          },
          {
            id: 'mv',
            label: 'retention_metrics',
            sub: 'related: metric view',
            mono: true,
            col: 2,
            row: 0,
            domain: 'governance',
            icon: 'data-model',
            detail:
              'Holds the Retention Rate measure. The Page explains the term and the metric view computes it, so the body links here instead of copying SQL.',
          },
          {
            id: 'dashboard',
            label: 'Student success',
            sub: 'related: dashboard',
            col: 2,
            row: 1,
            domain: 'apps',
            icon: 'dashboard',
            detail: 'A dashboard that reports the KPI. Listing it shows readers where the definition is used.',
          },
          {
            id: 'gross',
            label: 'Persistence rate',
            sub: 'related: Page',
            col: 2,
            row: 2,
            domain: 'governance',
            icon: 'list',
            detail:
              'A nearby term with its own Page. Persistence counts students enrolled at any institution, so linking it keeps people from treating the two as synonyms.',
          },
          {
            id: 'answer',
            label: 'Genie One answer',
            sub: 'cites the Page',
            col: 1,
            row: 2,
            kind: 'surface',
            domain: 'apps',
            icon: 'users',
            detail:
              'When a question uses retention or freshman retention, Genie One answers with this definition and shows the Page as a citation.',
          },
        ],
        edges: [
          { from: 'domain', to: 'page', label: 'holds' },
          { from: 'source', to: 'page', label: 'source' },
          { from: 'page', to: 'mv' },
          { from: 'page', to: 'dashboard' },
          { from: 'page', to: 'gross' },
          { from: 'page', to: 'answer', label: 'cited in' },
        ],
        legend: [{ kind: 'highlight', label: 'The Page' }],
      },
      examples: [
        {
          label: 'Page template',
          language: 'markdown',
          code: `Name:        <the term business users say>
Domain:      <domain or subdomain>
Owner:       <the person who resolves disputes about this term>
Synonyms:    <acronyms, legacy names, and words from real questions>
Description: <one sentence that separates this term from nearby terms>

## Definition
<What the term means, in two or three sentences.>

## Includes
- <what counts>

## Excludes
- <what does not count, and where it goes instead>

## How it is calculated
<Link the metric view measure with an @ mention. Do not copy the SQL.>

## How the business uses it
<Decisions, reports, and teams that depend on it.>

## Not the same as
- <nearby term>: <how it differs>

## Examples
- <a worked case with numbers>

Sources:        <policy documents, glossaries, or Databricks assets>
Related assets: <metric views, tables, dashboards, Genie Agents, other Pages>`,
          notes: [
            'Leave out sections that do not apply, but keep the order so every Page reads the same way.',
            'Do not put personal or sensitive information in names, descriptions, synonyms, or the body.',
          ],
        },
      ],
      table: {
        caption: 'What the body needs for each kind of Page',
        columns: ['Kind of Page', 'What the body must cover'],
        rows: [
          [
            'KPI, such as Retention rate',
            'Definition, includes and excludes, the cohort and time basis, the linked measure, and nearby KPIs it is not.',
          ],
          [
            'Business entity, such as Student',
            'What makes one instance, its identifier, lifecycle states, the system of record, and related entities.',
          ],
          [
            'Status or code set, such as Enrollment status',
            'Each value with its meaning, the allowed transitions, and which values count in which KPIs.',
          ],
          ['Acronym, such as FTE', 'The expansion, a link to the full term’s Page, and where the acronym is used.'],
          [
            'Policy or rule, such as Satisfactory academic progress',
            'The rule, its effective date, who owns it, and the assets that enforce it.',
          ],
        ],
      },
      links: [{ label: 'Pages', url: 'https://docs.databricks.com/aws/en/uc-semantics/pages' }],
    },
    {
      id: 'page-example',
      heading: 'Worked example: the Retention rate Page',
      prose:
        'The template filled in for a KPI, followed by the differences between a weak Page and a strong one. A curator should be able to certify the strong version without asking a question.',
      examples: [
        {
          label: 'Retention rate',
          language: 'markdown',
          code: `Name:        Retention rate
Domain:      Students
Owner:       <institutional research lead>
Synonyms:    fall-to-fall retention, first-year retention, freshman retention
Description: The share of a fall entering cohort that is enrolled again the next fall.

## Definition
The retention rate is the share of first-time, full-time, bachelor's degree-seeking
students in a fall entering cohort who are enrolled again at the census date of the
next fall.

## Includes
- First-time, full-time, degree-seeking students counted at the fall census date

## Excludes
- Transfer, part-time, and non-degree students, which are reported separately
- Allowable exclusions such as death, permanent disability, military service,
  or an official church mission

## How it is calculated
Use the Retention Rate measure in @retention_metrics. Do not recompute it from @cohorts.

## How the business uses it
Enrollment planning, IPEDS and accreditation reporting, and student success goals.

## Not the same as
- Persistence rate: enrolled at any institution the next fall, including after a transfer.
- Graduation rate: completed a credential within 150 percent of normal time.

## Examples
- A fall 2025 cohort of 2,000 students with 1,640 enrolled in fall 2026 has a
  retention rate of 82 percent.

Sources:        IPEDS retention rate definition, institutional research reporting policy
Related assets: @retention_metrics, Student success dashboard, Student success analyst
                Genie Agent, Persistence rate Page, Graduation rate Page`,
        },
      ],
      table: {
        caption: 'Weak and strong versions of the same Page',
        columns: ['Weak Page', 'Strong Page'],
        rows: [
          [
            'Description: Retention.',
            'Description: the share of a fall entering cohort that is enrolled again the next fall.',
          ],
          ['Owner: whoever created the draft', 'Owner: a named institutional research lead who resolves disputes'],
          [
            'Synonyms: retention, persistence, graduation rate, continuation',
            'Synonyms: fall-to-fall retention, freshman retention. Persistence and graduation rate get their own Pages.',
          ],
          ['Body: students who come back', 'Body: definition, includes, excludes, examples, and nearby terms'],
          ['Calculation: SQL pasted into the body', 'Calculation: an @ mention of the Retention Rate measure'],
          [
            'No sources',
            'The IPEDS definition and the reporting policy as sources; the metric view, dashboard, and agent as related assets',
          ],
          [
            'Two published Pages for the same term',
            'One certified Page, with the older Page deprecated and pointing to it',
          ],
        ],
      },
    },
    {
      id: 'table-docs',
      heading: 'Table comments, column comments, and wikis',
      prose:
        'Comments and wikis describe one table. Pages define concepts that span many assets. Genie relies on table and column descriptions, so write them for an analyst who has never seen the table.',
      examples: [
        {
          label: 'Table and column comments',
          language: 'sql',
          code: `COMMENT ON TABLE main.student_success.cohorts IS
  'One row per student per fall entering cohort. Key: student_id and cohort_term. Refreshed nightly from the student information system after the census date. Use retention_metrics for KPIs.';

ALTER TABLE main.student_success.cohorts ALTER COLUMN college_code COMMENT
  'College of the first declared major: AS = Arts and Sciences, BU = Business, EN = Engineering.';

ALTER TABLE main.student_success.cohorts ALTER COLUMN entry_type COMMENT
  'FIRST_TIME, TRANSFER, or READMIT. Only FIRST_TIME counts in the retention cohort.';

ALTER TABLE main.student_success.cohorts ALTER COLUMN enrolled_next_fall COMMENT
  'True when the student is enrolled at the next fall census date. Null until that census.';`,
          notes: [
            'A table comment covers what one row is, the key, the source and refresh, intended use, and caveats.',
            'A column comment covers meaning, unit, valid values or code mappings, and what a null means.',
          ],
        },
        {
          label: 'Wiki template for one table (Beta)',
          language: 'markdown',
          code: `Description: Fall entering cohorts and their outcomes, one row per student, refreshed nightly.

## What this table is for
Retention and completion analysis. For KPIs, use @retention_metrics.

## Grain and keys
One row per student per fall cohort. Key: student_id, cohort_term.

## How to use it
Filter allowable_exclusion = false for IPEDS-style rates. Join students on student_id.

## Known caveats
Outcomes for the newest cohort fill in after the next fall census.

## Related Pages
Retention rate, Entering cohort

Sources: Retention rate Page, IPEDS retention rate definition`,
          notes: ['A new wiki starts from the table comment. After that, the wiki and the comment are independent.'],
        },
      ],
      options: {
        caption: 'Comment, wiki, or Page',
        rows: [
          {
            option: 'Table and column comments',
            when: 'Every table and column, especially codes, units, and keys.',
            tradeoffs:
              'Shown in Catalog Explorer and information_schema, and read by Genie. Plain text, so keep each one short. AI-generated comments give a first draft to review.',
          },
          {
            option: 'Table wiki (Beta)',
            when: 'A table people read directly needs longer context: how to use it, caveats, and the Pages it relies on.',
            tradeoffs:
              'Rich text with sources, comments, reactions, and suggested edits. It documents one table and does not update the table comment.',
          },
          {
            option: 'Page',
            when: 'The context is a business concept used across many tables.',
            tradeoffs:
              'One authoritative definition that Genie One prioritizes and cites. Not the place for one table’s grain or load schedule.',
          },
        ],
        recommendation:
          'Comment every table and column, add a wiki to the few tables people query directly, and move shared definitions into Pages.',
      },
      links: [
        { label: 'Table wikis (Beta)', url: 'https://docs.databricks.com/aws/en/uc-semantics/wikis' },
        { label: 'AI-generated comments', url: 'https://docs.databricks.com/aws/en/comments/ai-comments' },
      ],
    },
    {
      id: 'metric-view',
      heading: 'Metric view template with agent metadata',
      prose:
        'The metric view holds the calculation behind each KPI Page. Agent metadata, which means comments, display names, formats, and synonyms, tells Genie and dashboards what each field and measure means. Synonyms and formats need YAML version 1.1 on Databricks Runtime 17.3 or above.',
      examples: [
        {
          label: 'retention_metrics',
          language: 'yaml',
          code: `version: 1.1
comment: >-
  Student success KPIs for fall entering cohorts. Definitions live on the
  Retention rate and Entering cohort Pages in the Students domain.
source: main.student_success.cohorts

joins:
  - name: student
    source: main.student_success.students
    'on': source.student_id = student.student_id
    rely:
      at_most_one_match: true

fields:
  - name: cohort_term
    expr: source.cohort_term
    display_name: Entering Cohort
    synonyms: ['cohort', 'entering class', 'starting term']
  - name: college
    expr: >-
      CASE source.college_code WHEN 'AS' THEN 'Arts and Sciences'
      WHEN 'BU' THEN 'Business' WHEN 'EN' THEN 'Engineering' END
    comment: College of the student's first declared major.
    display_name: College
    synonyms: ['school', 'academic unit']
  - name: residency
    expr: >-
      CASE student.residency_code WHEN 'IS' THEN 'In-state'
      WHEN 'OS' THEN 'Out-of-state' WHEN 'IN' THEN 'International' END
    display_name: Residency
    synonyms: ['tuition status', 'residency status']

measures:
  - name: cohort_students
    expr: >-
      COUNT(DISTINCT source.student_id) FILTER (WHERE source.entry_type = 'FIRST_TIME'
      AND source.enrollment_load = 'FT' AND source.degree_seeking AND NOT source.allowable_exclusion)
    comment: First-time, full-time, degree-seeking students in the fall cohort, after allowable exclusions.
    display_name: Cohort Students
    synonyms: ['cohort size', 'entering students']
  - name: retained_students
    expr: >-
      COUNT(DISTINCT source.student_id) FILTER (WHERE source.entry_type = 'FIRST_TIME'
      AND source.enrollment_load = 'FT' AND source.degree_seeking AND NOT source.allowable_exclusion
      AND source.enrolled_next_fall)
    comment: Cohort students enrolled again at the next fall census date.
    display_name: Retained Students
  - name: retention_rate
    expr: MEASURE(retained_students) / MEASURE(cohort_students)
    comment: Retained students divided by cohort students. Defined on the Retention rate Page.
    display_name: Retention Rate
    synonyms: ['retention', 'fall-to-fall retention', 'freshman retention']
    format:
      type: percentage
      decimal_places:
        type: exact
        places: 1`,
          notes: [
            'Create it with CREATE VIEW main.student_success.retention_metrics WITH METRICS LANGUAGE YAML AS $$ ... $$.',
            'CREATE OR REPLACE VIEW drops the view’s tags, including certification. ALTER VIEW ... AS $$ ... $$ changes the definition and keeps them.',
          ],
        },
      ],
      points: [
        {
          strong: 'Name measures the way the business says them.',
          text: 'Keep a stable snake_case name and put the Page’s term in display_name, so Retention Rate in a chart matches Retention rate on the Page.',
        },
        {
          strong: 'Put the business rule in the measure.',
          text: 'The FILTER clause keeps only first-time, full-time, degree-seeking students for every consumer, instead of relying on each query to remember it.',
        },
        {
          strong: 'Map codes in fields.',
          text: 'A CASE expression turns AS, BU, and EN into college names once, so answers never show codes.',
        },
        {
          strong: 'Use real synonyms only.',
          text: 'Each field or measure takes up to 10. Take them from real questions; a synonym that names a different concept, such as persistence, makes answers wrong.',
        },
      ],
      links: [
        { label: 'Metric views', url: 'https://docs.databricks.com/aws/en/uc-semantics/metric-views' },
        { label: 'YAML syntax', url: 'https://docs.databricks.com/aws/en/uc-semantics/metric-views/yaml-reference' },
        {
          label: 'Agent metadata in metric views',
          url: 'https://docs.databricks.com/aws/en/uc-semantics/agent-metadata',
        },
      ],
    },
    {
      id: 'genie-agent',
      heading: 'Genie Agent instructions and a benchmark set',
      prose:
        'A curated agent should lean on the metric view and example SQL and keep its text instructions short. Benchmarks are the competency questions for the domain. Each one is a question in business words plus the SQL that returns the right answer.',
      examples: [
        {
          label: 'Text instructions for the Student success analyst agent',
          language: 'text',
          code: `Use the retention_metrics metric view for cohort size, retained students, and
retention rate. Answer in the names it returns, never in codes.

When a user asks about retention without naming a cohort, ask: "Which entering
cohort should I use, for example fall 2025?"

When a user asks for retention that includes part-time or transfer students,
explain that the retention rate covers first-time, full-time students only, as
defined on the Retention rate Page, and offer the cohort counts instead.

When a user asks about persistence, explain that it is a different measure,
defined on the Persistence rate Page, and do not answer with retention.

Instructions you must follow when providing summaries
- Round percentages to one decimal place.
- Name the measure used, such as Retention Rate.`,
          notes: [
            'Each clarification rule names its trigger and the exact question to ask.',
            'Only text instructions change summaries, under the heading shown in the last block.',
          ],
        },
      ],
      table: {
        caption: 'Benchmark set for the Students domain',
        columns: ['Question', 'What it tests'],
        rows: [
          [
            'What was freshman retention by school for the fall 2025 cohort?',
            'Two synonyms, freshman retention and school, and the cohort rules',
          ],
          [
            'Which residency group had the highest retention for the fall 2024 cohort?',
            'Residency names instead of codes, and the Retention Rate measure',
          ],
          ['How large was the entering class in fall 2025?', 'A synonym for cohort size'],
          [
            'What is the persistence rate for the fall 2025 cohort?',
            'A nearby term the metric view does not define, so the agent points to its Page instead of answering with retention',
          ],
          [
            'Show retention including part-time students',
            'The agent explains the full-time rule instead of changing the definition',
          ],
        ],
      },
      points: [
        {
          strong: 'Prefer SQL over prose.',
          text: 'Define metrics and filters in the metric view or SQL expressions, teach hard questions with example SQL, and keep text instructions for behavior.',
        },
        {
          strong: 'Write triggers and actions.',
          text: 'Say when to ask for clarification and exactly what to ask, rather than asking Genie to clarify when needed.',
        },
        {
          strong: 'Score every change.',
          text: 'Run the benchmarks before and after you add a synonym, comment, or instruction, and keep the change only when the score holds or rises.',
        },
      ],
      links: [
        {
          label: 'Curate an effective Genie Agent',
          url: 'https://docs.databricks.com/aws/en/genie-agents/best-practices',
        },
        { label: 'Test and monitor a Genie Agent', url: 'https://docs.databricks.com/aws/en/genie-agents/monitor' },
      ],
    },
    {
      id: 'checklist',
      heading: 'Review checklist before you certify',
      prose:
        'Certify an object only when it passes its checklist. Certification uses the system.certification_status tag on tables, views, metric views, dashboards, Genie Agents, apps, notebooks, and Pages. Curators certify Pages, and the ASSIGN permission on the tag lets you certify the rest.',
      table: {
        caption: 'Ready when',
        columns: ['Object', 'Ready when'],
        rows: [
          [
            'Domain',
            'Published, with a business owner, a technical owner, a curator group, and MANAGE PAGES limited to a steward group.',
          ],
          [
            'Governed tag',
            'Has an owner, a closed list of values, and ASSIGN granted only to the groups that apply it.',
          ],
          [
            'Page',
            'Named owner, one-sentence description, includes and excludes, real synonyms, sources, a linked metric view, and no sensitive data.',
          ],
          [
            'Table',
            'Table and column comments state the grain, keys, units, and code meanings. Sensitive columns are tagged.',
          ],
          [
            'Metric view',
            'Measures match the Page, codes map to names, synonyms are reviewed, and the definition is in Git.',
          ],
          [
            'Genie Agent',
            'Uses the certified metric view, keeps instructions short, and was tested as a non-admin user.',
          ],
          ['Benchmarks', 'Cover each synonym and coded field, with scores recorded before and after the change.'],
          ['Older sources', 'Superseded tables, dashboards, and Pages are deprecated and point to their replacements.'],
        ],
      },
      examples: [
        {
          label: 'Certify, then find what is certified',
          language: 'sql',
          code: `SET TAG ON TABLE main.student_success.retention_metrics \`system.certification_status\` = \`certified\`;

-- In the workspace search box:
--   type:table certificationStatus:certified
--   certificationStatus:deprecated`,
          notes: [
            'Pages are certified from the Page menu with Assign certification.',
            'Automated tag assignment (Beta) can deprecate tables nobody has queried for a set number of days.',
          ],
        },
      ],
      links: [
        {
          label: 'Certify or deprecate data',
          url: 'https://docs.databricks.com/aws/en/data-governance/unity-catalog/certify-deprecate-data',
        },
      ],
    },
  ],
  related: [
    { slug: 'ontology', title: 'Databricks Ontology best practices' },
    { slug: 'pages', title: 'Databricks Pages' },
    { slug: 'domains-subdomains', title: 'Databricks Domains and Subdomains' },
    { slug: 'metric-views', title: 'Metric views' },
    { slug: 'ontology-design', title: 'Ontology design best practices' },
  ],
};
