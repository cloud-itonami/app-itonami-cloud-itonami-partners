import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace submitPartnerIntake {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    countryCode: {
      displayName: 'CountryCode';
      multiplicity: false;
      nullable: false;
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
    identityVerified: {
      displayName: 'IdentityVerified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    pitchText: {
      displayName: 'PitchText';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    submittedAt: {
      displayName: 'SubmittedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
   * Creates a new PartnerApplicant record from the web intake form submission, triggering the ScreeningAdvisor pipeline.
   */
  export interface Params {
    readonly countryCode: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly identityVerified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly pitchText: ActionParam.PrimitiveType<'string'>;

    readonly submittedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new PartnerApplicant record from the web intake form submission, triggering the ScreeningAdvisor pipeline.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: submitPartnerIntake.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<submitPartnerIntake.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new PartnerApplicant record from the web intake form submission, triggering the ScreeningAdvisor pipeline.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} countryCode
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [identityVerified]
 * @param {ActionParam.PrimitiveType<"string">} pitchText
 * @param {ActionParam.PrimitiveType<"timestamp">} submittedAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface submitPartnerIntake extends ActionDefinition<submitPartnerIntake.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'submitPartnerIntake';
    description: 'Creates a new PartnerApplicant record from the web intake form submission, triggering the ScreeningAdvisor pipeline.';
    displayName: 'Submit Partner Intake';
    modifiedEntities: {
      PartnerApplicant: {
        created: true;
        modified: false;
      };
    };
    parameters: submitPartnerIntake.ParamsDefinition;
    rid: 'ri.action.submit-partner-intake';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'submit-partner-intake';

    signatures: submitPartnerIntake.Signatures;
  };
  apiName: 'submitPartnerIntake';
  type: 'action';
  unsanitizedApiName: 'submit-partner-intake';
  osdkMetadata: typeof $osdkMetadata;
}

export const submitPartnerIntake: submitPartnerIntake = {
  apiName: 'submitPartnerIntake',
  type: 'action',
  unsanitizedApiName: 'submit-partner-intake',
  osdkMetadata: $osdkMetadata,
};
