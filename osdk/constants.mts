export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-partners" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-partners-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.partnerrecruitmentscreening" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiPartners" as const;
export const ONTOLOGY_DISPLAY_NAME = "Local Partner Recruitment & Screening Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for recruiting, screening, and granting exclusive territory rights to local franchise operators (partners) across cloud-itonami business verticals, governed by a ScreeningAdvisor ⊣ PartnerGov" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/partner-recruitment-screening-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "PartnerApplicant": "entityId",
  "ScreeningAssessment": "entityId",
  "TerritoryGrant": "entityId",
  "BusinessVertical": "entityId",
  "GovernorDecision": "entityId",
  "AuditLedgerEntry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "submit-partner-intake": {
    "objectType": "PartnerApplicant",
    "primaryKey": "entityId"
  },
  "run-screening-assessment": {
    "objectType": "ScreeningAssessment",
    "primaryKey": "entityId"
  },
  "approve-governor-decision": {
    "objectType": "GovernorDecision",
    "primaryKey": "entityId"
  },
  "issue-territory-grant": {
    "objectType": "TerritoryGrant",
    "primaryKey": "entityId"
  },
  "append-audit-ledger-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
