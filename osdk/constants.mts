export const REPO_FULL_NAME = "cloud-itonami/app-itonami-rirekisho" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-rirekisho-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.rirekishooperatorblind" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiRirekisho" as const;
export const ONTOLOGY_DISPLAY_NAME = "Rirekisho Operator-Blind Resume Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for operator-blind resume authoring where encrypted envelope data is inaccessible to operators while non-PII cohort projections remain queryable." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "confirmed" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "rirekishoOperatorBlindToRepositoryAnchor",
    "fromObject": "RirekishoEnvelope",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "rirekishoOperatorBlindToCanonicalParent",
    "fromObject": "RirekishoEnvelope",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 1 as const;
export const SDK_PACKAGE_NAME = "@itonami/rirekisho-operator-blind-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "RirekishoEnvelope": "entityId",
  "ShokurekiEntry": "entityId",
  "CohortProjection": "entityId",
  "QuotaAllocation": "entityId",
  "ProvenanceChain": "entityId",
  "DisclosureRecord": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "seal-rirekisho-envelope": {
    "objectType": "RirekishoEnvelope",
    "primaryKey": "entityId"
  },
  "allocate-quota": {
    "objectType": "QuotaAllocation",
    "primaryKey": "entityId"
  },
  "append-provenance-step": {
    "objectType": "ProvenanceChain",
    "primaryKey": "entityId"
  },
  "derive-cohort-projection": {
    "objectType": "CohortProjection",
    "primaryKey": "entityId"
  },
  "record-disclosure-event": {
    "objectType": "DisclosureRecord",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
