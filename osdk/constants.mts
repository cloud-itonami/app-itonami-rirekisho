export const REPO_FULL_NAME = "cloud-itonami/app-itonami-rirekisho" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-rirekisho-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.rirekishooperatorblind" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiRirekisho" as const;
export const ONTOLOGY_DISPLAY_NAME = "Rirekisho Operator-Blind Resume Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for operator-blind resume authoring where encrypted personal data (envelope) is structurally inaccessible to operators while non-PII cohort projections remain queryable." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/rirekisho-operator-blind-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "RirekishoEnvelope": "envelopeId",
  "CohortProjection": "projectionId",
  "ShokurekiEntry": "entryId",
  "QuotaAllocation": "quotaId",
  "DisclosureRecord": "disclosureId",
  "ProvenanceChain": "chainId"
} as const;
export const ACTION_BINDINGS = {
  "seal-rirekisho-envelope": {
    "objectType": "RirekishoEnvelope",
    "primaryKey": "envelopeId"
  },
  "derive-cohort-projection": {
    "objectType": "CohortProjection",
    "primaryKey": "projectionId"
  },
  "record-disclosure-event": {
    "objectType": "DisclosureRecord",
    "primaryKey": "disclosureId"
  },
  "allocate-quota": {
    "objectType": "QuotaAllocation",
    "primaryKey": "quotaId"
  },
  "append-provenance-step": {
    "objectType": "ProvenanceChain",
    "primaryKey": "chainId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
