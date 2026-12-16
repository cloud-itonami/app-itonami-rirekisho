<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-rirekisho — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-rirekisho-v1`
- **Display Name**: Rirekisho Operator-Blind Resume Ontology
- **Verification State**: `confirmed`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `rirekishoOperatorBlindToRepositoryAnchor` -> `gov.RepositoryAnchor`, `rirekishoOperatorBlindToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 1 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `RirekishoEnvelope` (PK: `entityId`) — Encrypted resume envelope containing PII (name, DOB, address, education history) that is structurally inaccessible to operators.
- `ShokurekiEntry` (PK: `entityId`) — Individual work-history entry within a resume, containing role, company, period, and skill tags.
- `CohortProjection` (PK: `entityId`) — Non-PII aggregate projection (ISCO-08 code, country, seniority, skill set, count) visible to operators for Datalog queries.
- `QuotaAllocation` (PK: `entityId`) — Allocation record governing how many resume envelopes may be created or processed within a time window.
- `ProvenanceChain` (PK: `entityId`) — Immutable append-only chain of provenance steps recording who performed which operation and when.
- `DisclosureRecord` (PK: `entityId`) — Record of a disclosure event where encrypted data was made accessible to an authorized party.
