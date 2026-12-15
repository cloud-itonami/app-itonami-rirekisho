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
  description: "Common governed interface for cloud-itonami/app-itonami-rirekisho under ADR-2608130100 and ADR-0093.",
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

export const objRirekishoEnvelope = defineObject({
  apiName: "RirekishoEnvelope",
  displayName: "履歴書封筒",
  pluralDisplayName: "履歴書封筒s",
  description: "The encrypted resume envelope containing personal identity data (name, DOB, address, education history). Structurally unreadable by operators — only the data owner can decrypt via",
  primaryKeyPropertyApiName: "envelopeId",
  titlePropertyApiName: "envelopeId",
  implementsInterfaces: interfaceMapping,
  properties: {
    envelopeId: str(),
    sealFingerprint: str(),
    isSealed: bool(),
    formVersion: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCohortProjection = defineObject({
  apiName: "CohortProjection",
  displayName: "コホート射影",
  pluralDisplayName: "コホート射影s",
  description: "Non-PII projection of resume data for operator-visible analytics. Contains ISCO-08 occupation codes, country, seniority level, skill sets, and aggregate counts — zero personally id",
  primaryKeyPropertyApiName: "projectionId",
  titlePropertyApiName: "projectionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    projectionId: str(),
    iscoCode: str(),
    countryCode: str(),
    seniorityLevel: int(),
    skillCount: int(),
    envelopeId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objShokurekiEntry = defineObject({
  apiName: "ShokurekiEntry",
  displayName: "職歴エントリ",
  pluralDisplayName: "職歴エントリs",
  description: "A single work-history entry within the resume, containing employer, role, period, and responsibilities. Part of the encrypted envelope surface.",
  primaryKeyPropertyApiName: "entryId",
  titlePropertyApiName: "entryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entryId: str(),
    employerName: str(),
    roleTitle: str(),
    startMonth: int(),
    startYear: int(),
    endMonth: int(),
    endYear: int(),
    envelopeId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objQuotaAllocation = defineObject({
  apiName: "QuotaAllocation",
  displayName: "クォータ配分",
  pluralDisplayName: "クォータ配分s",
  description: "A quota allocation record governing how many cohort projections may be derived from a given envelope, enforcing k-anonymity thresholds.",
  primaryKeyPropertyApiName: "quotaId",
  titlePropertyApiName: "quotaId",
  implementsInterfaces: interfaceMapping,
  properties: {
    quotaId: str(),
    maxProjections: int(),
    currentUsage: int(),
    kAnonymityThreshold: int(),
    envelopeId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDisclosureRecord = defineObject({
  apiName: "DisclosureRecord",
  displayName: "開示記録",
  pluralDisplayName: "開示記録s",
  description: "An immutable audit record of when and by whom (if anyone) a disclosure event occurred on the envelope surface. Tracks access attempts and their outcomes.",
  primaryKeyPropertyApiName: "disclosureId",
  titlePropertyApiName: "disclosureId",
  implementsInterfaces: interfaceMapping,
  properties: {
    disclosureId: str(),
    envelopeId: str(),
    accessOutcome: str(),
    accessedAt: ts(),
    isAuthorized: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProvenanceChain = defineObject({
  apiName: "ProvenanceChain",
  displayName: "来歴チェーン",
  pluralDisplayName: "来歴チェーンs",
  description: "A provenance chain linking data transformations from source envelope through cohort projection, ensuring traceability without exposing PII.",
  primaryKeyPropertyApiName: "chainId",
  titlePropertyApiName: "chainId",
  implementsInterfaces: interfaceMapping,
  properties: {
    chainId: str(),
    sourceEnvelopeId: str(),
    targetProjectionId: str(),
    transformStep: int(),
    transformType: str(),
    envelopeId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkEnvelopeContainsShokureki = defineLink({
  apiName: "envelopeContainsShokureki",
  one: {
    object: objRirekishoEnvelope,
    metadata: {
      apiName: "workHistoryEntries",
      displayName: "workHistoryEntries",
      pluralDisplayName: "workHistoryEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objShokurekiEntry,
    metadata: {
      apiName: "parentEnvelope",
      displayName: "parentEnvelope",
      pluralDisplayName: "parentEnvelope",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "envelopeId",
});

export const linkEnvelopeYieldsCohortProjection = defineLink({
  apiName: "envelopeYieldsCohortProjection",
  one: {
    object: objRirekishoEnvelope,
    metadata: {
      apiName: "cohortProjections",
      displayName: "cohortProjections",
      pluralDisplayName: "cohortProjections",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCohortProjection,
    metadata: {
      apiName: "sourceEnvelope",
      displayName: "sourceEnvelope",
      pluralDisplayName: "sourceEnvelope",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "envelopeId",
});

export const linkEnvelopeGovernsQuota = defineLink({
  apiName: "envelopeGovernsQuota",
  one: {
    object: objRirekishoEnvelope,
    metadata: {
      apiName: "quotaAllocations",
      displayName: "quotaAllocations",
      pluralDisplayName: "quotaAllocations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objQuotaAllocation,
    metadata: {
      apiName: "governingEnvelope",
      displayName: "governingEnvelope",
      pluralDisplayName: "governingEnvelope",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "envelopeId",
});

export const linkEnvelopeHasDisclosure = defineLink({
  apiName: "envelopeHasDisclosure",
  one: {
    object: objRirekishoEnvelope,
    metadata: {
      apiName: "disclosureRecords",
      displayName: "disclosureRecords",
      pluralDisplayName: "disclosureRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDisclosureRecord,
    metadata: {
      apiName: "targetEnvelope",
      displayName: "targetEnvelope",
      pluralDisplayName: "targetEnvelope",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "envelopeId",
});

export const linkEnvelopeFeedsProvenance = defineLink({
  apiName: "envelopeFeedsProvenance",
  one: {
    object: objRirekishoEnvelope,
    metadata: {
      apiName: "provenanceChains",
      displayName: "provenanceChains",
      pluralDisplayName: "provenanceChains",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProvenanceChain,
    metadata: {
      apiName: "sourceEnvelope",
      displayName: "sourceEnvelope",
      pluralDisplayName: "sourceEnvelope",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "envelopeId",
});

export const actionSealRirekishoEnvelope = defineCreateObjectAction({
  objectType: objRirekishoEnvelope,
  apiName: "seal-rirekisho-envelope",
  displayName: "封筒封入",
  description: "Seal a new resume envelope using the injected seal-fn, making personal data structurally unreadable to operators.",
  status: "active",
  parameterConfiguration: {
    envelopeId: reqStr(),
    sealFingerprint: reqStr(),
    isSealed: reqBool(),
    formVersion: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDeriveCohortProjection = defineCreateObjectAction({
  objectType: objCohortProjection,
  apiName: "derive-cohort-projection",
  displayName: "コホート射影導出",
  description: "Derive a non-PII cohort projection from an envelope, enforcing k-anonymity thresholds and quota limits.",
  status: "active",
  parameterConfiguration: {
    projectionId: reqStr(),
    iscoCode: reqStr(),
    countryCode: reqStr(),
    seniorityLevel: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordDisclosureEvent = defineCreateObjectAction({
  objectType: objDisclosureRecord,
  apiName: "record-disclosure-event",
  displayName: "開示記録",
  description: "Record an access attempt on an envelope surface, capturing outcome and authorization status.",
  status: "active",
  parameterConfiguration: {
    disclosureId: reqStr(),
    envelopeId: reqStr(),
    accessOutcome: reqStr(),
    accessedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAllocateQuota = defineCreateObjectAction({
  objectType: objQuotaAllocation,
  apiName: "allocate-quota",
  displayName: "クォータ配分",
  description: "Allocate a new quota for cohort projection derivation against a specific envelope.",
  status: "active",
  parameterConfiguration: {
    quotaId: reqStr(),
    maxProjections: reqInt(),
    currentUsage: reqInt(),
    kAnonymityThreshold: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAppendProvenanceStep = defineCreateObjectAction({
  objectType: objProvenanceChain,
  apiName: "append-provenance-step",
  displayName: "来歴ステップ追加",
  description: "Append a new transformation step to the provenance chain, linking source envelope to derived projection.",
  status: "active",
  parameterConfiguration: {
    chainId: reqStr(),
    sourceEnvelopeId: reqStr(),
    targetProjectionId: reqStr(),
    transformStep: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
