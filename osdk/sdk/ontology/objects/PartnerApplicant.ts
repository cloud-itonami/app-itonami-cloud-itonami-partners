import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ScreeningAssessment } from './ScreeningAssessment.js';
import type { AuditLedgerEntry } from './AuditLedgerEntry.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace PartnerApplicant {
  export type PropertyKeys =
    | 'countryCode'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'identityVerified'
    | 'pitchText'
    | 'submittedAt'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly auditEntry: $SingleLinkAccessor<AuditLedgerEntry>;
    readonly screeningAssessments: ScreeningAssessment.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CountryCode'
     */
    readonly countryCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IdentityVerified'
     */
    readonly identityVerified: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PitchText'
     */
    readonly pitchText: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SubmittedAt'
     */
    readonly submittedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<PartnerApplicant, PartnerApplicant.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PartnerApplicant.Props = keyof PartnerApplicant.Props,
  > = $Osdk.Instance<PartnerApplicant, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PartnerApplicant.Props = keyof PartnerApplicant.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface PartnerApplicant extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'PartnerApplicant';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: PartnerApplicant.ObjectSet;
    props: PartnerApplicant.Props;
    linksType: PartnerApplicant.Links;
    strictProps: PartnerApplicant.StrictProps;
    requiredProps: 'entityId';
    apiName: 'PartnerApplicant';
    description: 'An individual human who has submitted a pitch via the web intake form seeking to become a local operator of a specific itonami business vertical.';
    displayName: 'Partner Applicant';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      auditEntry: $ObjectMetadata.Link<AuditLedgerEntry, false>;
      screeningAssessments: $ObjectMetadata.Link<ScreeningAssessment, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CountryCode'
       */
      countryCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IdentityVerified'
       */
      identityVerified: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PitchText'
       */
      pitchText: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SubmittedAt'
       */
      submittedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.PartnerApplicant';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const PartnerApplicant = {
  type: 'object',
  apiName: 'PartnerApplicant',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.PartnerApplicant',
  },
} satisfies PartnerApplicant & { internalDoNotUseMetadata: { rid: string } } as PartnerApplicant;
