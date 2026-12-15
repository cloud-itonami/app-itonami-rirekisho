import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ShokurekiEntry } from './ShokurekiEntry.js';
import type { CohortProjection } from './CohortProjection.js';
import type { QuotaAllocation } from './QuotaAllocation.js';
import type { DisclosureRecord } from './DisclosureRecord.js';
import type { ProvenanceChain } from './ProvenanceChain.js';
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

export namespace RirekishoEnvelope {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'envelopeId'
    | 'executionMode'
    | 'formVersion'
    | 'governanceStatus'
    | 'isSealed'
    | 'sealFingerprint'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly cohortProjections: CohortProjection.ObjectSet;
    readonly disclosureRecords: DisclosureRecord.ObjectSet;
    readonly provenanceChains: ProvenanceChain.ObjectSet;
    readonly quotaAllocations: QuotaAllocation.ObjectSet;
    readonly workHistoryEntries: ShokurekiEntry.ObjectSet;
  }

  export interface Props {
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
     *   display name: 'EnvelopeId'
     */
    readonly envelopeId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FormVersion'
     */
    readonly formVersion: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsSealed'
     */
    readonly isSealed: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SealFingerprint'
     */
    readonly sealFingerprint: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<RirekishoEnvelope, RirekishoEnvelope.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RirekishoEnvelope.Props = keyof RirekishoEnvelope.Props,
  > = $Osdk.Instance<RirekishoEnvelope, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RirekishoEnvelope.Props = keyof RirekishoEnvelope.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface RirekishoEnvelope extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'RirekishoEnvelope';
  primaryKeyApiName: 'envelopeId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: RirekishoEnvelope.ObjectSet;
    props: RirekishoEnvelope.Props;
    linksType: RirekishoEnvelope.Links;
    strictProps: RirekishoEnvelope.StrictProps;
    requiredProps: 'envelopeId';
    apiName: 'RirekishoEnvelope';
    description: 'The encrypted resume envelope containing personal identity data (name, DOB, address, education history). Structurally unreadable by operators — only the data owner can decrypt via';
    displayName: '履歴書封筒';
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
      cohortProjections: $ObjectMetadata.Link<CohortProjection, true>;
      disclosureRecords: $ObjectMetadata.Link<DisclosureRecord, true>;
      provenanceChains: $ObjectMetadata.Link<ProvenanceChain, true>;
      quotaAllocations: $ObjectMetadata.Link<QuotaAllocation, true>;
      workHistoryEntries: $ObjectMetadata.Link<ShokurekiEntry, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'envelopeId';
    primaryKeyType: 'string';
    properties: {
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
       *   display name: 'EnvelopeId'
       */
      envelopeId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FormVersion'
       */
      formVersion: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsSealed'
       */
      isSealed: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SealFingerprint'
       */
      sealFingerprint: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.RirekishoEnvelope';
    status: 'ACTIVE';
    titleProperty: 'envelopeId';
    type: 'object';
    visibility: undefined;
  };
}

export const RirekishoEnvelope = {
  type: 'object',
  apiName: 'RirekishoEnvelope',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'envelopeId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.RirekishoEnvelope',
  },
} satisfies RirekishoEnvelope & { internalDoNotUseMetadata: { rid: string } } as RirekishoEnvelope;
