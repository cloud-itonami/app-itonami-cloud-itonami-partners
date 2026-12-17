<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-cloud-itonami-partners — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-partners-v1`
- **Display Name**: PARTNERS Canonical Taxonomy
- **Verification State**: `confirmed`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.BunruiTaikeiScheme`
- **Cross-Ontology Links (2)**: `partnersToRepositoryAnchor` -> `gov.RepositoryAnchor`, `partnersToCanonicalParent` -> `oac.BunruiTaikeiScheme`
- **Indexed Markdown Artifacts**: 2 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (4)
- `PartnersSchemeEntry` (PK: `schemeEntryId`) — Confirmed canonical scheme entry aligned to oac.BunruiTaikeiScheme (PARTNERS).
- `PartnersConceptNode` (PK: `conceptNodeId`) — Deterministic classification node implementing oac.ContentAddressedArtifact.
- `PartnersCrosswalkEdge` (PK: `crosswalkEdgeId`) — Deterministic typed crosswalk link connecting PARTNERS concepts to external registries.
- `PartnersReceipt` (PK: `receiptId`) — Content-addressed CARv2 / B2 persistence receipt for PARTNERS.
