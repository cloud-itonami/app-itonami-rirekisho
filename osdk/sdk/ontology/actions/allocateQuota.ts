import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace allocateQuota {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    currentUsage: {
      displayName: 'CurrentUsage';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    envelopeId: {
      displayName: 'EnvelopeId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    kAnonymityThreshold: {
      displayName: 'KAnonymityThreshold';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    maxProjections: {
      displayName: 'MaxProjections';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    quotaId: {
      displayName: 'QuotaId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Allocate a new quota for cohort projection derivation against a specific envelope.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly currentUsage: ActionParam.PrimitiveType<'integer'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly envelopeId?: ActionParam.PrimitiveType<'string'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly kAnonymityThreshold: ActionParam.PrimitiveType<'integer'>;

    readonly maxProjections: ActionParam.PrimitiveType<'integer'>;

    readonly quotaId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Allocate a new quota for cohort projection derivation against a specific envelope.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: allocateQuota.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<allocateQuota.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Allocate a new quota for cohort projection derivation against a specific envelope.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"integer">} currentUsage
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} [envelopeId]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} kAnonymityThreshold
 * @param {ActionParam.PrimitiveType<"integer">} maxProjections
 * @param {ActionParam.PrimitiveType<"string">} quotaId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface allocateQuota extends ActionDefinition<allocateQuota.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'allocateQuota';
    description: 'Allocate a new quota for cohort projection derivation against a specific envelope.';
    displayName: 'クォータ配分';
    modifiedEntities: {
      QuotaAllocation: {
        created: true;
        modified: false;
      };
    };
    parameters: allocateQuota.ParamsDefinition;
    rid: 'ri.action.allocate-quota';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'allocate-quota';

    signatures: allocateQuota.Signatures;
  };
  apiName: 'allocateQuota';
  type: 'action';
  unsanitizedApiName: 'allocate-quota';
  osdkMetadata: typeof $osdkMetadata;
}

export const allocateQuota: allocateQuota = {
  apiName: 'allocateQuota',
  type: 'action',
  unsanitizedApiName: 'allocate-quota',
  osdkMetadata: $osdkMetadata,
};
