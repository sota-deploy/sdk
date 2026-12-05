/**
 * TypeScript type definitions for the sota.io API.
 */

// ---------------------------------------------------------------------------
// Client configuration
// ---------------------------------------------------------------------------

/** Options for constructing a {@link SotaClient}. */
export interface SotaClientOptions {
  /** sota.io API key (starts with `sota_`). */
  apiKey: string;
  /** API base URL. Defaults to `https://api.sota.io`. */
  baseUrl?: string;
}

// ---------------------------------------------------------------------------
// Core domain types
// ---------------------------------------------------------------------------

/** A sota.io project. */
export interface Project {
  id: string;
  user_id: string;
  name: string;
  slug: string;
  /** Optional git repository URL the project is associated with. Informational in v1. */
  git_url?: string | null;
  /** Optional git branch name (free-form; conventional default is `main`). Null when no branch was specified. */
  git_branch?: string | null;
  /**
   * The project's public URL, e.g. `https://my-app.sota.io`, or
   * `https://app1.neolab.sota.io` for an Enterprise app. Show this instead of
   * composing one from the slug. Absent on API versions before it existed.
   */
  url?: string;
  /**
   * How people reach a sota Enterprise app (`GET /v1/projects/{id}` only).
   * Present only for a project of a sota Enterprise account while the platform
   * has password protection per app switched on; absent otherwise (ordinary
   * projects, the switch off, older APIs, and the list and create answers).
   * Read only: the owner or an admin changes the mode and the password in the
   * sota dashboard; the API never returns the password or its hash.
   */
  enterprise_access?: ProjectEnterpriseAccess;
  created_at: string;
  updated_at: string;
}

/**
 * The access mode of a sota Enterprise app: `sso` (the company sign-in, the
 * default), `password` (one shared password per app) or `sso_and_password`
 * (either). A newer API may add a mode; treat an unknown one as unknown.
 */
export type EnterpriseAccessMode = 'sso' | 'password' | 'sso_and_password';

/** `enterprise_access` of {@link Project}. */
export interface ProjectEnterpriseAccess {
  mode: EnterpriseAccessMode | (string & {});
  /** Whether a password is stored for the app (never the password itself). */
  password_set: boolean;
}

/** A single deployment of a project. */
export interface Deployment {
  id: string;
  project_id: string;
  status: string;
  url?: string;
  image_tag?: string;
  build_method?: string;
  framework?: string;
  error?: string;
  created_at: string;
  updated_at: string;
}

/** An environment variable attached to a project. */
export interface EnvVar {
  id: string;
  project_id: string;
  key: string;
  value?: string;
  created_at: string;
  updated_at: string;
}

/** A custom domain attached to a project. */
export interface Domain {
  id: string;
  project_id: string;
  user_id: string;
  domain: string;
  status: string;
  dns_type: string;
  last_checked_at?: string;
  verified_at?: string;
  error_message?: string;
  created_at: string;
  updated_at: string;
}

/** DNS record instructions for pointing a custom domain. */
export interface DNSInstructions {
  /** Record type: "A" for apex domains, "CNAME" for subdomains. */
  type: string;
  /** Record name: "@" for apex, or subdomain prefix (e.g., "app"). */
  name: string;
  /** Record value: IP address for A records, or "{slug}.sota.io" for CNAME. */
  value: string;
}

/** A domain with DNS setup instructions (returned by addDomain and getDomain). */
export interface DomainResponse {
  domain: Domain;
  dns_instructions?: DNSInstructions;
}

// ---------------------------------------------------------------------------
// Account (GET /v1/account)
// ---------------------------------------------------------------------------

/** Plan limits of the account. */
export interface AccountPlan {
  name: string;
  max_projects: number;
  max_databases: number;
  max_custom_domains: number;
  max_builds_per_day: number;
  max_memory_mb: number;
  max_cpu_millicores: number;
  max_deploy_bytes: number;
}

/** Current usage of the account. */
export interface AccountUsage {
  projects: number;
  max_projects: number;
  databases: number;
  max_databases: number;
  domains: number;
  max_custom_domains: number;
}

/** Non-sensitive facts of a sota Enterprise account. */
export interface AccountEnterprise {
  customer_label: string;
  landing_url: string;
  /** For example `<app>.yourcompany.sota.io`. */
  app_host_pattern: string;
  app_limit: number;
  /** null when the API could not read the app list. */
  apps_used: number | null;
  server_status: string;
  /** Public IPv4 of the company's server (source of every outgoing connection); "" or absent when unknown. */
  outgoing_ipv4?: string;
  /** not_set_up | saved_untested | verified | unknown */
  sign_in_state: string;
  users_and_access_url: string;
  sign_in_setup_url: string;
}

/** An account the signed-in person is a member of. */
export interface AccountMembership {
  member_id?: string;
  account_user_id: string;
  account_label?: string;
  /** developer | admin */
  role: string;
  /** all | selected */
  project_scope: string;
}

/** The signed-in account: plan limits, usage and Enterprise facts. */
export interface Account {
  user_id: string;
  /** owner, or developer/admin when the person acts for another account. */
  role?: string;
  can_create_projects?: boolean;
  create_accounts?: string[];
  acting_for?: AccountMembership | null;
  memberships?: AccountMembership[];
  team_key_expires_at?: string;
  plan: AccountPlan;
  usage: AccountUsage | null;
  enterprise: AccountEnterprise | null;
  /**
   * true when the platform has connectors switched on and the person owns or
   * is a member of a sota Enterprise account (apps can use
   * `/.sota/claude.js` and `sota.connectors.json`). Absent on older APIs.
   */
  connectors_enabled?: boolean;
  /**
   * true when the platform has model connections switched on and the account
   * this answer describes (own, or `acting_for`) is sota Enterprise. Absent
   * on older APIs.
   */
  models_enabled?: boolean;
  /**
   * The account's model connections (only with `models_enabled`; absent when
   * they could not be read right now). Never a key or a part of it.
   */
  models?: AccountModels;
}

// ---------------------------------------------------------------------------
// Model connections (sota Enterprise; the company's own provider keys)
// ---------------------------------------------------------------------------

/** The environment variable names a connection is delivered under (never values). */
export interface ModelConnectionEnv {
  /** For example `ANTHROPIC_API_KEY`. */
  api_key: string;
  /** For example `ANTHROPIC_MODEL`. */
  model: string;
  /** Only for an OpenAI-compatible endpoint: `OPENAI_COMPATIBLE_BASE_URL`. */
  base_url?: string;
}

/** One model connection of the account, as `GET /v1/account` lists it. */
export interface AccountModelConnection {
  /** anthropic | openai | mistral | openai_compatible */
  provider: string;
  default_model: string;
  /** untested | verified | failed */
  test_status: string;
  env: ModelConnectionEnv;
}

/** The models block of `GET /v1/account`. */
export interface AccountModels {
  connections: AccountModelConnection[];
  /** The dashboard page where the owner or an admin adds and changes connections. */
  page_url: string;
}

/** One variable name an app gets (or would get) from the account. Never a value. */
export interface ProjectModelVariable {
  name: string;
  /** api_key | model | base_url | catalog */
  role: string;
  /** account (sota sets it) | app (the app's own variable of that name wins) */
  source: string;
  /** The account's value of this name is in the running container. */
  in_running: boolean;
}

/** One account connection in an app's model view. */
export interface ProjectModelConnection {
  connection_id: string;
  provider: string;
  default_model: string;
  /** untested | verified | failed */
  test_status: string;
  /** on | off (switched off for this app) | overridden (the app sets the key itself) | model_overridden */
  state: string;
  variables: ProjectModelVariable[];
}

/** The account variables an app gets (`GET /v1/projects/{id}/models`). */
export interface ProjectModels {
  /** false for an app of an account that is not sota Enterprise (then nothing else is set). */
  enabled: boolean;
  /** The dashboard page where the owner or an admin manages the connections. */
  manage_url?: string;
  connections?: ProjectModelConnection[];
  /** `SOTA_MODELS`, or null when the app does not get it. */
  catalog_variable?: ProjectModelVariable | null;
  /** The running app has other values than a redeploy would give it. */
  redeploy_needed?: boolean;
  /** new | changed | removed | switched_off | override_changed */
  reasons?: string[];
}

// ---------------------------------------------------------------------------
// Connectors of an app (GET /v1/projects/{id}/connectors, sota Enterprise)
// ---------------------------------------------------------------------------

/** One connector a `sota.connectors.json` asks for. */
export interface ConnectorProposalServer {
  /** The connector's name as the app uses it (its display name in claude.ai). */
  server: string;
  /** The tools the app asks for; null when the file does not say. */
  tools: string[] | null;
}

/** The latest `sota.connectors.json` a deploy carried. It never allows anything by itself. */
export interface ConnectorProposal {
  deployment_id: string | null;
  servers: ConnectorProposalServer[];
  /** Problems found in the file (the deploy still built). */
  problems: string[];
  created_at: string;
}

/** One tool of a connector in the app's status. */
export interface ProjectConnectorTool {
  name: string;
  /** The app may call it now. */
  allowed: boolean;
  /** The owner or an admin has to tick it (it can change data, or changed since its tick). */
  needs_tick: boolean;
}

/** One connector the app asks for or may call. */
export interface ProjectConnector {
  server: string;
  /** A connector with this name (or alias) is registered for the account. */
  registered: boolean;
  connector_id?: string;
  /** The connector is on the app's allow list. */
  allowed: boolean;
  /** The connector is registered but turned off. */
  disabled?: boolean;
  tools: ProjectConnectorTool[];
}

/** An app's connector status: what it asks for, what is allowed, what the owner still has to do. */
export interface ProjectConnectors {
  /** false for an app of an account that is not sota Enterprise. */
  enabled: boolean;
  proposal: ConnectorProposal | null;
  connectors: ProjectConnector[];
  /** Ready-to-show sentences for the owner or an admin. */
  owner_actions: string[];
}

// ---------------------------------------------------------------------------
// API response envelopes
// ---------------------------------------------------------------------------

/** Envelope for single-item API responses. */
export interface DataResponse<T> {
  data: T;
}

/** Pagination metadata returned with list responses. */
export interface Pagination {
  next_cursor?: string;
  has_more: boolean;
}

/** Envelope for list API responses. */
export interface ListResponse<T> {
  data: T[];
  pagination?: Pagination;
}

/** Body returned by the API when an error occurs. */
export interface APIErrorBody {
  error: {
    code: string;
    message: string;
  };
}

// ---------------------------------------------------------------------------
// Method parameter types
// ---------------------------------------------------------------------------

/** Options for creating a new project. */
export interface CreateProjectOptions {
  /** Human-readable project name. */
  name: string;
  /** URL-safe slug (auto-generated from name if omitted). */
  slug?: string;
  /** Optional git repository URL to associate with the project (informational). */
  git_url?: string;
  /** Optional branch name (only meaningful when `git_url` is set). */
  git_branch?: string;
}

/** Options for setting an environment variable. */
export interface SetEnvVarOptions {
  /** Variable name. */
  key: string;
  /** Variable value. */
  value: string;
}

/** Options for list endpoints that support cursor-based pagination. */
export interface ListOptions {
  /** Cursor returned by a previous list call. */
  cursor?: string;
  /** Maximum number of items to return. */
  limit?: number;
}
