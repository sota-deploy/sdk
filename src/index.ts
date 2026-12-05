/**
 * @sota-io/sdk — TypeScript SDK for the sota.io deployment platform.
 *
 * @packageDocumentation
 */

export { SotaClient } from './client.js';
export { SotaError, SotaAPIError } from './errors.js';
export type {
  SotaClientOptions,
  Project,
  ProjectEnterpriseAccess,
  EnterpriseAccessMode,
  Deployment,
  EnvVar,
  Domain,
  DNSInstructions,
  DomainResponse,
  DataResponse,
  ListResponse,
  Pagination,
  APIErrorBody,
  CreateProjectOptions,
  SetEnvVarOptions,
  ListOptions,
  Account,
  AccountPlan,
  AccountUsage,
  AccountEnterprise,
  AccountMembership,
  ConnectorProposal,
  ConnectorProposalServer,
  ProjectConnector,
  ProjectConnectorTool,
  ProjectConnectors,
  AccountModels,
  AccountModelConnection,
  ModelConnectionEnv,
  ProjectModels,
  ProjectModelConnection,
  ProjectModelVariable,
} from './types.js';
