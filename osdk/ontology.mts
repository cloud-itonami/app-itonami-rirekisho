import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objRirekishoEnvelope = defineObject({
  apiName: "RirekishoEnvelope",
  displayName: "履歴書封筒",
  pluralDisplayName: "履歴書封筒s",
  description: "Encrypted resume envelope containing PII (name, DOB, address, education history) that is structurally inaccessible to operators.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sealTimestamp: ts(),
    envelopeDigest: str(),
    isSealed: bool(),
    cryptoProviderId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objShokurekiEntry = defineObject({
  apiName: "ShokurekiEntry",
  displayName: "職務経歴書エントリ",
  pluralDisplayName: "職務経歴書エントリs",
  description: "Individual work-history entry within a resume, containing role, company, period, and skill tags.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    roleTitle: str(),
    companyName: str(),
    startYear: int(),
    endYear: int(),
    skillTags: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCohortProjection = defineObject({
  apiName: "CohortProjection",
  displayName: "コホート射影",
  pluralDisplayName: "コホート射影s",
  description: "Non-PII aggregate projection (ISCO-08 code, country, seniority, skill set, count) visible to operators for Datalog queries.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    iscoCode: str(),
    countryCode: str(),
    seniorityLevel: int(),
    aggregateSkillSet: str(),
    memberCount: int(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objQuotaAllocation = defineObject({
  apiName: "QuotaAllocation",
  displayName: "クォータ割当",
  pluralDisplayName: "クォータ割当s",
  description: "Allocation record governing how many resume envelopes may be created or processed within a time window.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    allocatedCount: int(),
    consumedCount: int(),
    windowStart: ts(),
    windowEnd: ts(),
    isExhausted: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProvenanceChain = defineObject({
  apiName: "ProvenanceChain",
  displayName: "来歴チェーン",
  pluralDisplayName: "来歴チェーンs",
  description: "Immutable append-only chain of provenance steps recording who performed which operation and when.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    stepIndex: int(),
    actorId: str(),
    stepTimestamp: ts(),
    stepDigest: str(),
    isVerified: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDisclosureRecord = defineObject({
  apiName: "DisclosureRecord",
  displayName: "開示記録",
  pluralDisplayName: "開示記録s",
  description: "Record of a disclosure event where encrypted data was made accessible to an authorized party.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    disclosureTimestamp: ts(),
    recipientId: str(),
    envelopeId: str(),
    isAuthorized: bool(),
    accessScope: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkContainsShokurekiEntry = defineLink({
  apiName: "containsShokurekiEntry",
  one: {
    object: objRirekishoEnvelope,
    metadata: {
      apiName: "parentEnvelope",
      displayName: "parentEnvelope",
      pluralDisplayName: "parentEnvelope",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objShokurekiEntry,
    metadata: {
      apiName: "childEntries",
      displayName: "childEntries",
      pluralDisplayName: "childEntries",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProjectsToCohort = defineLink({
  apiName: "projectsToCohort",
  one: {
    object: objShokurekiEntry,
    metadata: {
      apiName: "sourceEntry",
      displayName: "sourceEntry",
      pluralDisplayName: "sourceEntry",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCohortProjection,
    metadata: {
      apiName: "targetProjections",
      displayName: "targetProjections",
      pluralDisplayName: "targetProjections",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernedByQuota = defineLink({
  apiName: "governedByQuota",
  one: {
    object: objRirekishoEnvelope,
    metadata: {
      apiName: "governingAllocation",
      displayName: "governingAllocation",
      pluralDisplayName: "governingAllocation",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objQuotaAllocation,
    metadata: {
      apiName: "governedEnvelopes",
      displayName: "governedEnvelopes",
      pluralDisplayName: "governedEnvelopes",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTracedByProvenance = defineLink({
  apiName: "tracedByProvenance",
  one: {
    object: objRirekishoEnvelope,
    metadata: {
      apiName: "tracedEnvelope",
      displayName: "tracedEnvelope",
      pluralDisplayName: "tracedEnvelope",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProvenanceChain,
    metadata: {
      apiName: "provenanceSteps",
      displayName: "provenanceSteps",
      pluralDisplayName: "provenanceSteps",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTriggeredDisclosure = defineLink({
  apiName: "triggeredDisclosure",
  one: {
    object: objProvenanceChain,
    metadata: {
      apiName: "sourceChain",
      displayName: "sourceChain",
      pluralDisplayName: "sourceChain",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDisclosureRecord,
    metadata: {
      apiName: "disclosureEvents",
      displayName: "disclosureEvents",
      pluralDisplayName: "disclosureEvents",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "rirekishoOperatorBlindToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "rirekishoOperatorBlindGovernedRecords",
      displayName: "rirekishoOperatorBlindGovernedRecords",
      pluralDisplayName: "rirekishoOperatorBlindGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRirekishoEnvelope,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "rirekishoOperatorBlindToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "rirekishoOperatorBlindDomainItems",
      displayName: "rirekishoOperatorBlindDomainItems",
      pluralDisplayName: "rirekishoOperatorBlindDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRirekishoEnvelope,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionSealRirekishoEnvelope = defineCreateObjectAction({
  objectType: objRirekishoEnvelope,
  apiName: "seal-rirekisho-envelope",
  displayName: "履歴書封筒を封入",
  description: "Seal a resume envelope with actor-side encryption, making PII inaccessible to operators.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sealTimestamp: reqTs(),
    envelopeDigest: reqStr(),
    isSealed: reqBool(),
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
  displayName: "クォータを割当",
  description: "Allocate a new quota window for envelope creation within a defined time period.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    allocatedCount: reqInt(),
    consumedCount: reqInt(),
    windowStart: reqTs(),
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
  displayName: "来歴ステップを追加",
  description: "Append an immutable provenance step to the chain, recording actor and action digest.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    stepIndex: reqInt(),
    actorId: reqStr(),
    stepTimestamp: reqTs(),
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
  displayName: "コホート射影を導出",
  description: "Derive a non-PII cohort projection from shokureki entries using k-anonymity thresholds.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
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
  displayName: "開示イベントを記録",
  description: "Record an authorized disclosure event when encrypted envelope data is shared with a verified party.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    disclosureTimestamp: reqTs(),
    recipientId: reqStr(),
    envelopeId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
