import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-partners under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objPartnerApplicant = defineObject({
  apiName: "PartnerApplicant",
  displayName: "Partner Applicant",
  pluralDisplayName: "Partner Applicants",
  description: "An individual human who has submitted a pitch via the web intake form seeking to become a local operator of a specific itonami business vertical.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    pitchText: str(),
    countryCode: str(),
    submittedAt: ts(),
    identityVerified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objScreeningAssessment = defineObject({
  apiName: "ScreeningAssessment",
  displayName: "Screening Assessment",
  pluralDisplayName: "Screening Assessments",
  description: "A plausibility score and narrative produced by the ScreeningAdvisor (sealed LLM node) for a given applicant pitch.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    plausibilityScore: dbl(),
    narrativeSummary: str(),
    assessedAt: ts(),
    advisorConfidence: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTerritoryGrant = defineObject({
  apiName: "TerritoryGrant",
  displayName: "Territory Grant",
  pluralDisplayName: "Territory Grants",
  description: "An exclusive territory rights record granted to a partner after human sign-off by the PartnerGovernor.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    territoryCode: str(),
    grantedAt: ts(),
    governorApproved: bool(),
    auditLedgerHash: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBusinessVertical = defineObject({
  apiName: "BusinessVertical",
  displayName: "Business Vertical",
  pluralDisplayName: "Business Verticals",
  description: "A specific cloud-itonami business vertical (e.g., local food delivery, community logistics) that can be operated by a partner.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    verticalName: str(),
    verticalDescription: str(),
    isActive: bool(),
    openedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorDecision = defineObject({
  apiName: "GovernorDecision",
  displayName: "Governor Decision",
  pluralDisplayName: "Governor Decisions",
  description: "A decision record produced by the PartnerGovernor actor, either approving or rejecting a screening assessment for territory grant.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    decisionOutcome: str(),
    decisionRationale: str(),
    decidedAt: ts(),
    humanSignOff: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An immutable, hash-chained entry in the audit ledger recording state transitions and governance actions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    entryHash: str(),
    previousHash: str(),
    recordedAt: ts(),
    eventType: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkApplicantSubmittedAssessment = defineLink({
  apiName: "applicantSubmittedAssessment",
  one: {
    object: objPartnerApplicant,
    metadata: {
      apiName: "screeningAssessments",
      displayName: "screeningAssessments",
      pluralDisplayName: "screeningAssessments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objScreeningAssessment,
    metadata: {
      apiName: "applicant",
      displayName: "applicant",
      pluralDisplayName: "applicant",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAssessmentEvaluatedByGovernor = defineLink({
  apiName: "assessmentEvaluatedByGovernor",
  one: {
    object: objScreeningAssessment,
    metadata: {
      apiName: "governorDecisions",
      displayName: "governorDecisions",
      pluralDisplayName: "governorDecisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernorDecision,
    metadata: {
      apiName: "assessment",
      displayName: "assessment",
      pluralDisplayName: "assessment",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDecisionGrantedTerritory = defineLink({
  apiName: "decisionGrantedTerritory",
  one: {
    object: objGovernorDecision,
    metadata: {
      apiName: "territoryGrants",
      displayName: "territoryGrants",
      pluralDisplayName: "territoryGrants",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTerritoryGrant,
    metadata: {
      apiName: "decision",
      displayName: "decision",
      pluralDisplayName: "decision",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTerritoryGrantCoversVertical = defineLink({
  apiName: "territoryGrantCoversVertical",
  one: {
    object: objTerritoryGrant,
    metadata: {
      apiName: "businessVerticals",
      displayName: "businessVerticals",
      pluralDisplayName: "businessVerticals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBusinessVertical,
    metadata: {
      apiName: "territoryGrants",
      displayName: "territoryGrants",
      pluralDisplayName: "territoryGrants",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAuditEntryRecordsEvent = defineLink({
  apiName: "auditEntryRecordsEvent",
  one: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "partnerApplicants",
      displayName: "partnerApplicants",
      pluralDisplayName: "partnerApplicants",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPartnerApplicant,
    metadata: {
      apiName: "auditEntry",
      displayName: "auditEntry",
      pluralDisplayName: "auditEntry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionSubmitPartnerIntake = defineCreateObjectAction({
  objectType: objPartnerApplicant,
  apiName: "submit-partner-intake",
  displayName: "Submit Partner Intake",
  description: "Creates a new PartnerApplicant record from the web intake form submission, triggering the ScreeningAdvisor pipeline.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    pitchText: reqStr(),
    countryCode: reqStr(),
    submittedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRunScreeningAssessment = defineCreateObjectAction({
  objectType: objScreeningAssessment,
  apiName: "run-screening-assessment",
  displayName: "Run Screening Assessment",
  description: "Invokes the sealed ScreeningAdvisor LLM node to produce a plausibility score and narrative for an applicant's pitch.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    plausibilityScore: reqDbl(),
    narrativeSummary: reqStr(),
    assessedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveGovernorDecision = defineCreateObjectAction({
  objectType: objGovernorDecision,
  apiName: "approve-governor-decision",
  displayName: "Approve Governor Decision",
  description: "Records an explicit human sign-off approving a GovernorDecision, enabling territory grant issuance.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    decisionOutcome: reqStr(),
    decisionRationale: reqStr(),
    decidedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIssueTerritoryGrant = defineCreateObjectAction({
  objectType: objTerritoryGrant,
  apiName: "issue-territory-grant",
  displayName: "Issue Territory Grant",
  description: "Creates an exclusive territory rights record for a partner after governor approval and human sign-off.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    territoryCode: reqStr(),
    grantedAt: reqTs(),
    governorApproved: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAppendAuditLedgerEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "append-audit-ledger-entry",
  displayName: "Append Audit Ledger Entry",
  description: "Appends a new hash-chained entry to the immutable audit ledger recording a state transition.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    entryHash: reqStr(),
    previousHash: reqStr(),
    recordedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
