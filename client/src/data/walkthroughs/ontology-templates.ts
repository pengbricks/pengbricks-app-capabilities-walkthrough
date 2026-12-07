import type { Walkthrough } from './types.ts';

export const walkthrough: Walkthrough = {
  slug: 'ontology-templates',
  area: 'Semantics & Ontology Guides',
  title: 'Databricks Ontology examples and templates',
  intro:
    'Copyable templates, worked examples, and reference diagrams for each building block of Genie Ontology: the domain tree, governed tags, Pages, table comments and wikis, metric views, Genie Agent instructions, benchmarks, and certification. Every example uses one Sales domain, so you can see how the pieces connect. Replace the names and keep the structure.',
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
      body: 'Create the Sales domain, the Net revenue Page, and its metric view before you copy the pattern to the next domain.',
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
        'A good ontology slice connects a business term to the data that computes it and the answer that cites it. In the Sales domain below, the Net revenue Page defines the term, the sales_metrics metric view computes it from documented tables, and a curated Genie Agent answers with the metric view. Genie Ontology reads all of it as modeled knowledge, next to the snippets it learns from usage.',
      diagram: {
        type: 'flow',
        title: 'Sales domain architecture',
        description:
          'Inside the Sales domain, the Net revenue Page links to the sales_metrics metric view, which reads the orders and customers tables and is used by the Sales analyst Genie Agent. Genie Ontology combines this modeled knowledge with learned knowledge and serves Genie One, Genie Code, and agents connected through MCP.',
        boundaries: [
          {
            label: 'Sales domain',
            fromRow: 0,
            toRow: 1,
            fromCol: 0,
            toCol: 2,
            detail:
              'Assets tagged sales appear in the domain, and the Page belongs to it. Genie Ontology reads all of it as modeled knowledge, and certification marks the parts the organization vouches for.',
          },
        ],
        nodes: [
          {
            id: 'page',
            label: 'Net revenue',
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
            label: 'sales_metrics',
            sub: 'metric view, certified',
            mono: true,
            col: 1,
            row: 0,
            domain: 'governance',
            icon: 'data-model',
            detail:
              'Computes Net Revenue, Active Customers, and Average Order Value once, with synonyms and formats, for dashboards, SQL, and Genie.',
          },
          {
            id: 'agent',
            label: 'Sales analyst',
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
            label: 'orders, customers',
            sub: 'comments, wikis, tags',
            mono: true,
            col: 1,
            row: 1,
            kind: 'store',
            domain: 'data',
            icon: 'database',
            detail:
              'Source tables with table and column comments, a wiki for the table people read directly, and sensitivity tags on columns.',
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
        'Domains sit on governed tags. A subdomain’s tag is its parent’s tag plus its own name, such as sales/retail, and a tree can go five levels deep. Keep it shallow, and add a subdomain only when it changes who curates it, who uses it, or how people browse.',
      diagram: {
        type: 'flow',
        title: 'Example domain tree',
        description:
          'The Discover page holds four top-level domains: Customer, Sales, Finance, and the default General domain. Sales has two subdomains, Retail and Wholesale, and Finance has one, Tax.',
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
            id: 'customer',
            label: 'Customer',
            sub: 'tag: customer',
            col: 0,
            row: 1,
            domain: 'governance',
            icon: 'list',
            detail:
              'A stable business area with no subdomains yet. Add one only when it changes ownership, audience, or navigation.',
          },
          {
            id: 'sales',
            label: 'Sales',
            sub: 'tag: sales',
            col: 2,
            row: 1,
            domain: 'governance',
            icon: 'list',
            detail:
              'Owned by sales operations. It splits into Retail and Wholesale because different teams curate them.',
          },
          {
            id: 'finance',
            label: 'Finance',
            sub: 'tag: finance',
            col: 3,
            row: 1,
            domain: 'governance',
            icon: 'list',
            detail: 'Finance curators hold MANAGE DOMAIN on this branch. The Tax subdomain has its own business owner.',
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
            id: 'retail',
            label: 'Retail',
            sub: 'tag: sales/retail',
            col: 1,
            row: 2,
            domain: 'data',
            icon: 'list',
            detail:
              'Tagging an asset sales/retail does not also tag it sales, but the asset still appears on the Sales page, its direct parent.',
          },
          {
            id: 'wholesale',
            label: 'Wholesale',
            sub: 'tag: sales/wholesale',
            col: 2,
            row: 2,
            domain: 'data',
            icon: 'list',
            detail:
              'A second subdomain of Sales. Siblings cannot share a name, and a subdomain has exactly one parent.',
          },
          {
            id: 'tax',
            label: 'Tax',
            sub: 'tag: finance/tax',
            col: 3,
            row: 2,
            domain: 'data',
            icon: 'list',
            detail:
              'Assets in Tax appear on the Finance page. A deeper level would appear only on its direct parent, not on Finance.',
          },
        ],
        edges: [
          { from: 'discover', to: 'customer' },
          { from: 'discover', to: 'sales' },
          { from: 'discover', to: 'finance' },
          { from: 'discover', to: 'general' },
          { from: 'sales', to: 'retail' },
          { from: 'sales', to: 'wholesale' },
          { from: 'finance', to: 'tax' },
        ],
        caption:
          'Tag names are case sensitive. Display names can differ from tags, and renaming a domain changes only its display name.',
      },
      table: {
        caption: 'Domain template, filled in for Sales',
        columns: ['Field', 'Example'],
        rows: [
          ['Governed tag', 'sales. Create the tag with the domain; a top-level domain tag cannot contain a slash.'],
          ['Display name', 'Sales'],
          ['Subtitle', 'Orders, customers, and revenue for every channel'],
          [
            'Description',
            'What belongs here, what does not, where to start, and where to ask questions. No personal or sensitive information.',
          ],
          ['Business owner', 'Head of sales operations'],
          ['Technical owner', 'Sales data engineering lead'],
          ['Curators', 'MANAGE DOMAIN for the sales curator group'],
          [
            'Page managers',
            'MANAGE PAGES for the sales steward group, after revoking the default grant to All account users',
          ],
          ['Sections', 'Start here, Certified KPIs, and Dashboards, each published from Edit Sections'],
        ],
      },
      examples: [
        {
          label: 'The same domain as code with Terraform',
          language: 'hcl',
          code: `# A key-only governed tag for the domain, then the domain itself
resource "databricks_tag_policy" "sales" {
  tag_key     = "sales"
  description = "Places an asset in the Sales domain."
}

resource "databricks_domain" "sales" {
  tag_key     = databricks_tag_policy.sales.tag_key
  subtitle    = "Orders, customers, and revenue for every channel"
  description = "Curated sales data. Start with the Certified KPIs section."

  icon = {
    name  = "BASKET"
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
            'Domain tags, such as sales and finance',
            'Key only. Places an asset in a domain. Subdomain tags such as sales/retail are created with the subdomain.',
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
          ['data_layer', 'bronze, silver, gold. Tells readers which layer of the medallion they are using.'],
          ['refresh_cadence', 'hourly, daily, weekly, monthly. Sets expectations for how fresh a table is.'],
        ],
      },
      examples: [
        {
          label: 'Apply the starter tags with SQL',
          language: 'sql',
          code: `-- Put a whole schema in the Sales domain; its tables and views inherit the tag
SET TAG ON SCHEMA main.sales \`sales\`;

-- Put one table in a subdomain
SET TAG ON TABLE main.sales.store_orders \`sales/retail\`;

-- Classify a column for ABAC policies
SET TAG ON COLUMN main.sales.customers.email \`data_sensitivity\` = \`confidential\`;

-- Set the layer and refresh cadence on a table
SET TAG ON TABLE main.sales.orders \`data_layer\` = \`gold\`;
SET TAG ON TABLE main.sales.orders \`refresh_cadence\` = \`hourly\`;

-- SET TAG fails when the key is already set, so remove it first to change a value
UNSET TAG ON TABLE main.sales.daily_summary \`system.certification_status\`;
SET TAG ON TABLE main.sales.daily_summary \`system.certification_status\` = \`deprecated\`;`,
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
          'The Net revenue Page belongs to the Sales domain and draws on a revenue policy as its source. It links to the sales_metrics metric view, the sales performance dashboard, and the Gross revenue Page as related assets, and Genie One cites it in answers.',
        nodes: [
          {
            id: 'domain',
            label: 'Sales domain',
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
            label: 'Revenue policy',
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
            label: 'Net revenue',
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
            label: 'sales_metrics',
            sub: 'related: metric view',
            mono: true,
            col: 2,
            row: 0,
            domain: 'governance',
            icon: 'data-model',
            detail:
              'Holds the Net Revenue measure. The Page explains the term and the metric view computes it, so the body links here instead of copying SQL.',
          },
          {
            id: 'dashboard',
            label: 'Sales performance',
            sub: 'related: dashboard',
            col: 2,
            row: 1,
            domain: 'apps',
            icon: 'dashboard',
            detail: 'A dashboard that reports the KPI. Listing it shows readers where the definition is used.',
          },
          {
            id: 'gross',
            label: 'Gross revenue',
            sub: 'related: Page',
            col: 2,
            row: 2,
            domain: 'governance',
            icon: 'list',
            detail:
              'A nearby term with its own Page. Linking it, and saying how the two differ, keeps people from treating them as synonyms.',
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
              'When a question uses net revenue or turnover, Genie One answers with this definition and shows the Page as a citation.',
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
            'KPI, such as Net revenue',
            'Definition, includes and excludes, time basis and currency, the linked measure, and nearby KPIs it is not.',
          ],
          [
            'Business entity, such as Customer',
            'What makes one instance, its identifier, lifecycle states, the system of record, and related entities.',
          ],
          [
            'Status or code set, such as Order status',
            'Each value with its meaning, the allowed transitions, and which values count in which KPIs.',
          ],
          ['Acronym, such as AOV', 'The expansion, a link to the full term’s Page, and where the acronym is used.'],
          [
            'Policy or rule, such as Revenue recognition',
            'The rule, its effective date, who owns it, and the assets that enforce it.',
          ],
        ],
      },
      links: [{ label: 'Pages', url: 'https://docs.databricks.com/aws/en/uc-semantics/pages' }],
    },
    {
      id: 'page-example',
      heading: 'Worked example: the Net revenue Page',
      prose:
        'The template filled in for a KPI, followed by the differences between a weak Page and a strong one. A curator should be able to certify the strong version without asking a question.',
      examples: [
        {
          label: 'Net revenue',
          language: 'markdown',
          code: `Name:        Net revenue
Domain:      Sales
Owner:       <sales finance lead>
Synonyms:    net sales, turnover
Description: The value of completed orders after discounts and returns, in US dollars.

## Definition
Net revenue is the value of completed orders after line discounts and processed
returns, recognized on the date the order completes, in US dollars.

## Includes
- Orders with status COMPLETED
- Line discounts and promotional credits, which reduce the amount

## Excludes
- Cancelled orders and test orders
- Taxes and shipping fees

## How it is calculated
Use the Net Revenue measure in @sales_metrics. Do not recompute it from @orders.

## How the business uses it
Monthly sales reporting, regional targets, and commission statements.

## Not the same as
- Gross revenue: before discounts and returns.
- Bookings: signed orders that have not completed yet.

## Examples
- A $100 order with a $10 discount adds $90.
- A $40 return processed in March lowers March net revenue by $40.

Sources:        Revenue recognition policy
Related assets: @sales_metrics, Sales performance dashboard, Sales analyst Genie Agent,
                Gross revenue Page, Bookings Page`,
        },
      ],
      table: {
        caption: 'Weak and strong versions of the same Page',
        columns: ['Weak Page', 'Strong Page'],
        rows: [
          [
            'Description: Revenue.',
            'Description: the value of completed orders after discounts and returns, in US dollars.',
          ],
          ['Owner: whoever created the draft', 'Owner: a named finance lead who resolves disputes'],
          [
            'Synonyms: sales, income, bookings, GMV, turnover',
            'Synonyms: net sales, turnover. Bookings and GMV get their own Pages.',
          ],
          ['Body: revenue is how much we sold', 'Body: definition, includes, excludes, examples, and nearby terms'],
          ['Calculation: SQL pasted into the body', 'Calculation: an @ mention of the Net Revenue measure'],
          ['No sources', 'The revenue policy as a source; the metric view, dashboard, and agent as related assets'],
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
          code: `COMMENT ON TABLE main.sales.orders IS
  'One row per order line. Key: order_id and line_number. Loaded hourly from the order system. Use sales_metrics for KPIs. Rows with is_test = true are test orders.';

ALTER TABLE main.sales.orders ALTER COLUMN region_code COMMENT
  'Sales region of the order: NA = North America, EM = EMEA, AP = APAC.';

ALTER TABLE main.sales.orders ALTER COLUMN net_amount COMMENT
  'Line amount after discounts and processed returns, in USD. Null until the order completes.';

ALTER TABLE main.sales.orders ALTER COLUMN order_status COMMENT
  'COMPLETED, CANCELLED, or RETURNED. Only COMPLETED counts in net revenue.';`,
          notes: [
            'A table comment covers what one row is, the key, the source and refresh, intended use, and caveats.',
            'A column comment covers meaning, unit, valid values or code mappings, and what a null means.',
          ],
        },
        {
          label: 'Wiki template for one table (Beta)',
          language: 'markdown',
          code: `Description: Order lines from the order system, one row per line, refreshed hourly.

## What this table is for
Order-level analysis. For KPIs, use @sales_metrics.

## Grain and keys
One row per order line. Key: order_id, line_number.

## How to use it
Filter is_test = false. Join customers on customer_id.

## Known caveats
Returns arrive up to 30 days after the order.

## Related Pages
Net revenue, Order status

Sources: Net revenue Page, Order status Page`,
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
          label: 'sales_metrics',
          language: 'yaml',
          code: `version: 1.1
comment: >-
  Sales KPIs over orders. Definitions live on the Net revenue, Active customer,
  and Average order value Pages in the Sales domain.
source: main.sales.orders
filter: is_test = false

joins:
  - name: customer
    source: main.sales.customers
    'on': source.customer_id = customer.customer_id
    rely:
      at_most_one_match: true

fields:
  - name: order_month
    expr: DATE_TRUNC('MONTH', source.order_date)
    display_name: Order Month
    synonyms: ['month', 'order period']
  - name: customer_segment
    expr: >-
      CASE customer.segment_code WHEN 'E' THEN 'Enterprise'
      WHEN 'M' THEN 'Mid-Market' WHEN 'S' THEN 'SMB' END
    comment: Customer size tier, mapped from the segment code.
    display_name: Customer Segment
    synonyms: ['segment', 'tier', 'account type']
  - name: region
    expr: >-
      CASE source.region_code WHEN 'NA' THEN 'North America'
      WHEN 'EM' THEN 'EMEA' WHEN 'AP' THEN 'APAC' END
    display_name: Region
    synonyms: ['territory', 'geo']

measures:
  - name: net_revenue
    expr: SUM(source.net_amount) FILTER (WHERE source.order_status = 'COMPLETED')
    comment: Completed orders after discounts and returns, in USD. Defined on the Net revenue Page.
    display_name: Net Revenue
    synonyms: ['net sales', 'turnover']
    format:
      type: currency
      currency_code: USD
      decimal_places:
        type: exact
        places: 2
  - name: completed_orders
    expr: COUNT(DISTINCT source.order_id) FILTER (WHERE source.order_status = 'COMPLETED')
    display_name: Completed Orders
  - name: active_customers
    expr: COUNT(DISTINCT source.customer_id) FILTER (WHERE source.order_status = 'COMPLETED')
    comment: Distinct customers with at least one completed order in the period.
    display_name: Active Customers
    synonyms: ['active accounts', 'buying customers']
  - name: average_order_value
    expr: MEASURE(net_revenue) / MEASURE(completed_orders)
    comment: Net revenue per completed order, computed after both are summed for the group.
    display_name: Average Order Value
    synonyms: ['AOV', 'average order size']`,
          notes: [
            'Create it with CREATE VIEW main.sales.sales_metrics WITH METRICS LANGUAGE YAML AS $$ ... $$.',
            'CREATE OR REPLACE VIEW drops the view’s tags, including certification. ALTER VIEW ... AS $$ ... $$ changes the definition and keeps them.',
          ],
        },
      ],
      points: [
        {
          strong: 'Name measures the way the business says them.',
          text: 'Keep a stable snake_case name and put the Page’s term in display_name, so Net Revenue in a chart matches Net revenue on the Page.',
        },
        {
          strong: 'Put the business rule in the measure.',
          text: 'The FILTER clause excludes cancelled orders for every consumer, instead of relying on each query to remember it.',
        },
        {
          strong: 'Map codes in fields.',
          text: 'A CASE expression turns E, M, and S into names once, so answers never show codes.',
        },
        {
          strong: 'Use real synonyms only.',
          text: 'Each field or measure takes up to 10. Take them from real questions; a synonym that names a different concept, such as bookings, makes answers wrong.',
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
          label: 'Text instructions for the Sales analyst agent',
          language: 'text',
          code: `Use the sales_metrics metric view for revenue, customers, and order value.
Answer in the business names it returns, never in codes.

When a user asks about revenue without a time range, ask: "Which period
should I use, for example last quarter or year to date?"

When a user asks for revenue that includes cancelled or returned orders,
explain that net revenue excludes them, as defined on the Net revenue Page,
and offer gross revenue instead.

Instructions you must follow when providing summaries
- Round currency to whole dollars.
- Name the measure used, such as Net Revenue.`,
          notes: [
            'Each clarification rule names its trigger and the exact question to ask.',
            'Only text instructions change summaries, under the heading shown in the last block.',
          ],
        },
      ],
      table: {
        caption: 'Benchmark set for the Sales domain',
        columns: ['Question', 'What it tests'],
        rows: [
          ['What was turnover by tier last quarter?', 'Two synonyms, turnover and tier, and the completed-orders rule'],
          [
            'Which territory had the most buying customers in March?',
            'Region names instead of codes, and the Active Customers measure',
          ],
          ['What is AOV for enterprise accounts this year?', 'An acronym, a coded segment, and the composed measure'],
          ['How many orders were cancelled last month?', 'A status code the KPIs exclude, counted on its own'],
          [
            'Show revenue including cancelled orders',
            'The agent explains the exclusion instead of changing the definition',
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
          code: `SET TAG ON TABLE main.sales.sales_metrics \`system.certification_status\` = \`certified\`;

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
