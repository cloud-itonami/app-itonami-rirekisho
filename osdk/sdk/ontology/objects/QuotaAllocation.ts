import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { RirekishoEnvelope } from './RirekishoEnvelope.js';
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

export namespace QuotaAllocation {
  export type PropertyKeys =
    | 'createdAt'
    | 'currentUsage'
    | 'egressPermitted'
    | 'envelopeId'
    | 'executionMode'
    | 'governanceStatus'
    | 'kAnonymityThreshold'
    | 'maxProjections'
    | 'quotaId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly governingEnvelope: $SingleLinkAccessor<RirekishoEnvelope>;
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
     *   display name: 'CurrentUsage'
     */
    readonly currentUsage: $PropType['integer'] | undefined;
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
    readonly envelopeId: $PropType['string'] | undefined;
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
     *   display name: 'KAnonymityThreshold'
     */
    readonly kAnonymityThreshold: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MaxProjections'
     */
    readonly maxProjections: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'QuotaId'
     */
    readonly quotaId: $PropType['string'];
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

  export interface ObjectSet extends $ObjectSet<QuotaAllocation, QuotaAllocation.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof QuotaAllocation.Props = keyof QuotaAllocation.Props,
  > = $Osdk.Instance<QuotaAllocation, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof QuotaAllocation.Props = keyof QuotaAllocation.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface QuotaAllocation extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'QuotaAllocation';
  primaryKeyApiName: 'quotaId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: QuotaAllocation.ObjectSet;
    props: QuotaAllocation.Props;
    linksType: QuotaAllocation.Links;
    strictProps: QuotaAllocation.StrictProps;
    requiredProps: 'quotaId';
    apiName: 'QuotaAllocation';
    description: 'A quota allocation record governing how many cohort projections may be derived from a given envelope, enforcing k-anonymity thresholds.';
    displayName: 'クォータ配分';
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
      governingEnvelope: $ObjectMetadata.Link<RirekishoEnvelope, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'quotaId';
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
       *   display name: 'CurrentUsage'
       */
      currentUsage: $PropertyDef<'integer', 'nullable', 'single'>;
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
      envelopeId: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'KAnonymityThreshold'
       */
      kAnonymityThreshold: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MaxProjections'
       */
      maxProjections: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'QuotaId'
       */
      quotaId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
    rid: 'ri.QuotaAllocation';
    status: 'ACTIVE';
    titleProperty: 'quotaId';
    type: 'object';
    visibility: undefined;
  };
}

export const QuotaAllocation = {
  type: 'object',
  apiName: 'QuotaAllocation',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'quotaId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.QuotaAllocation',
  },
} satisfies QuotaAllocation & { internalDoNotUseMetadata: { rid: string } } as QuotaAllocation;
