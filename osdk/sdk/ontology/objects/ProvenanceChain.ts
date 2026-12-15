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

export namespace ProvenanceChain {
  export type PropertyKeys =
    | 'chainId'
    | 'createdAt'
    | 'egressPermitted'
    | 'envelopeId'
    | 'executionMode'
    | 'governanceStatus'
    | 'sourceEnvelopeId'
    | 'targetProjectionId'
    | 'transformStep'
    | 'transformType'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly sourceEnvelope: $SingleLinkAccessor<RirekishoEnvelope>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ChainId'
     */
    readonly chainId: $PropType['string'];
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
     *   display name: 'SourceEnvelopeId'
     */
    readonly sourceEnvelopeId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TargetProjectionId'
     */
    readonly targetProjectionId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TransformStep'
     */
    readonly transformStep: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TransformType'
     */
    readonly transformType: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<ProvenanceChain, ProvenanceChain.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ProvenanceChain.Props = keyof ProvenanceChain.Props,
  > = $Osdk.Instance<ProvenanceChain, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ProvenanceChain.Props = keyof ProvenanceChain.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ProvenanceChain extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ProvenanceChain';
  primaryKeyApiName: 'chainId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ProvenanceChain.ObjectSet;
    props: ProvenanceChain.Props;
    linksType: ProvenanceChain.Links;
    strictProps: ProvenanceChain.StrictProps;
    requiredProps: 'chainId';
    apiName: 'ProvenanceChain';
    description: 'A provenance chain linking data transformations from source envelope through cohort projection, ensuring traceability without exposing PII.';
    displayName: '来歴チェーン';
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
      sourceEnvelope: $ObjectMetadata.Link<RirekishoEnvelope, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'chainId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ChainId'
       */
      chainId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
       *   display name: 'SourceEnvelopeId'
       */
      sourceEnvelopeId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TargetProjectionId'
       */
      targetProjectionId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TransformStep'
       */
      transformStep: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TransformType'
       */
      transformType: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.ProvenanceChain';
    status: 'ACTIVE';
    titleProperty: 'chainId';
    type: 'object';
    visibility: undefined;
  };
}

export const ProvenanceChain = {
  type: 'object',
  apiName: 'ProvenanceChain',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'chainId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ProvenanceChain',
  },
} satisfies ProvenanceChain & { internalDoNotUseMetadata: { rid: string } } as ProvenanceChain;
