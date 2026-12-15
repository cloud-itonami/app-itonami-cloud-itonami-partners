import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace runScreeningAssessment {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    advisorConfidence: {
      displayName: 'AdvisorConfidence';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    assessedAt: {
      displayName: 'AssessedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    narrativeSummary: {
      displayName: 'NarrativeSummary';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    plausibilityScore: {
      displayName: 'PlausibilityScore';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
   * Invokes the sealed ScreeningAdvisor LLM node to produce a plausibility score and narrative for an applicant's pitch.
   */
  export interface Params {
    readonly advisorConfidence?: ActionParam.PrimitiveType<'double'> | null;

    readonly assessedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly narrativeSummary: ActionParam.PrimitiveType<'string'>;

    readonly plausibilityScore: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Invokes the sealed ScreeningAdvisor LLM node to produce a plausibility score and narrative for an applicant's pitch.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: runScreeningAssessment.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<runScreeningAssessment.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Invokes the sealed ScreeningAdvisor LLM node to produce a plausibility score and narrative for an applicant's pitch.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} [advisorConfidence]
 * @param {ActionParam.PrimitiveType<"timestamp">} assessedAt
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} narrativeSummary
 * @param {ActionParam.PrimitiveType<"double">} plausibilityScore
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface runScreeningAssessment extends ActionDefinition<runScreeningAssessment.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'runScreeningAssessment';
    description: "Invokes the sealed ScreeningAdvisor LLM node to produce a plausibility score and narrative for an applicant's pitch.";
    displayName: 'Run Screening Assessment';
    modifiedEntities: {
      ScreeningAssessment: {
        created: true;
        modified: false;
      };
    };
    parameters: runScreeningAssessment.ParamsDefinition;
    rid: 'ri.action.run-screening-assessment';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'run-screening-assessment';

    signatures: runScreeningAssessment.Signatures;
  };
  apiName: 'runScreeningAssessment';
  type: 'action';
  unsanitizedApiName: 'run-screening-assessment';
  osdkMetadata: typeof $osdkMetadata;
}

export const runScreeningAssessment: runScreeningAssessment = {
  apiName: 'runScreeningAssessment',
  type: 'action',
  unsanitizedApiName: 'run-screening-assessment',
  osdkMetadata: $osdkMetadata,
};
