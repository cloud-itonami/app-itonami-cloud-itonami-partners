import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace issueTerritoryGrant {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    auditLedgerHash: {
      displayName: 'AuditLedgerHash';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governorApproved: {
      displayName: 'GovernorApproved';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    grantedAt: {
      displayName: 'GrantedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    territoryCode: {
      displayName: 'TerritoryCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Creates an exclusive territory rights record for a partner after governor approval and human sign-off.
   */
  export interface Params {
    readonly auditLedgerHash?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governorApproved: ActionParam.PrimitiveType<'boolean'>;

    readonly grantedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly territoryCode: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates an exclusive territory rights record for a partner after governor approval and human sign-off.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: issueTerritoryGrant.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<issueTerritoryGrant.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates an exclusive territory rights record for a partner after governor approval and human sign-off.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [auditLedgerHash]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} governorApproved
 * @param {ActionParam.PrimitiveType<"timestamp">} grantedAt
 * @param {ActionParam.PrimitiveType<"string">} territoryCode
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface issueTerritoryGrant extends ActionDefinition<issueTerritoryGrant.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'issueTerritoryGrant';
    description: 'Creates an exclusive territory rights record for a partner after governor approval and human sign-off.';
    displayName: 'Issue Territory Grant';
    modifiedEntities: {
      TerritoryGrant: {
        created: true;
        modified: false;
      };
    };
    parameters: issueTerritoryGrant.ParamsDefinition;
    rid: 'ri.action.issue-territory-grant';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'issue-territory-grant';

    signatures: issueTerritoryGrant.Signatures;
  };
  apiName: 'issueTerritoryGrant';
  type: 'action';
  unsanitizedApiName: 'issue-territory-grant';
  osdkMetadata: typeof $osdkMetadata;
}

export const issueTerritoryGrant: issueTerritoryGrant = {
  apiName: 'issueTerritoryGrant',
  type: 'action',
  unsanitizedApiName: 'issue-territory-grant',
  osdkMetadata: $osdkMetadata,
};
