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

export namespace ShokurekiEntry {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'employerName'
    | 'endMonth'
    | 'endYear'
    | 'entryId'
    | 'envelopeId'
    | 'executionMode'
    | 'governanceStatus'
    | 'roleTitle'
    | 'startMonth'
    | 'startYear'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly parentEnvelope: $SingleLinkAccessor<RirekishoEnvelope>;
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
     *   display name: 'EmployerName'
     */
    readonly employerName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EndMonth'
     */
    readonly endMonth: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EndYear'
     */
    readonly endYear: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntryId'
     */
    readonly entryId: $PropType['string'];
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
     *   display name: 'RoleTitle'
     */
    readonly roleTitle: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'StartMonth'
     */
    readonly startMonth: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'StartYear'
     */
    readonly startYear: $PropType['integer'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<ShokurekiEntry, ShokurekiEntry.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ShokurekiEntry.Props = keyof ShokurekiEntry.Props,
  > = $Osdk.Instance<ShokurekiEntry, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ShokurekiEntry.Props = keyof ShokurekiEntry.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ShokurekiEntry extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ShokurekiEntry';
  primaryKeyApiName: 'entryId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ShokurekiEntry.ObjectSet;
    props: ShokurekiEntry.Props;
    linksType: ShokurekiEntry.Links;
    strictProps: ShokurekiEntry.StrictProps;
    requiredProps: 'entryId';
    apiName: 'ShokurekiEntry';
    description: 'A single work-history entry within the resume, containing employer, role, period, and responsibilities. Part of the encrypted envelope surface.';
    displayName: '職歴エントリ';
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
      parentEnvelope: $ObjectMetadata.Link<RirekishoEnvelope, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entryId';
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
       *   display name: 'EmployerName'
       */
      employerName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EndMonth'
       */
      endMonth: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EndYear'
       */
      endYear: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntryId'
       */
      entryId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
       *   display name: 'RoleTitle'
       */
      roleTitle: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'StartMonth'
       */
      startMonth: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'StartYear'
       */
      startYear: $PropertyDef<'integer', 'nullable', 'single'>;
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
    rid: 'ri.ShokurekiEntry';
    status: 'ACTIVE';
    titleProperty: 'entryId';
    type: 'object';
    visibility: undefined;
  };
}

export const ShokurekiEntry = {
  type: 'object',
  apiName: 'ShokurekiEntry',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entryId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ShokurekiEntry',
  },
} satisfies ShokurekiEntry & { internalDoNotUseMetadata: { rid: string } } as ShokurekiEntry;
