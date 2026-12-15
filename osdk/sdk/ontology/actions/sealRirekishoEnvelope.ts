import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace sealRirekishoEnvelope {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    formVersion: {
      displayName: 'FormVersion';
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
    isSealed: {
      displayName: 'IsSealed';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    sealFingerprint: {
      displayName: 'SealFingerprint';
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
   * Seal a new resume envelope using the injected seal-fn, making personal data structurally unreadable to operators.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly envelopeId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly formVersion: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isSealed: ActionParam.PrimitiveType<'boolean'>;

    readonly sealFingerprint: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Seal a new resume envelope using the injected seal-fn, making personal data structurally unreadable to operators.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: sealRirekishoEnvelope.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<sealRirekishoEnvelope.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Seal a new resume envelope using the injected seal-fn, making personal data structurally unreadable to operators.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} envelopeId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} formVersion
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isSealed
 * @param {ActionParam.PrimitiveType<"string">} sealFingerprint
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface sealRirekishoEnvelope extends ActionDefinition<sealRirekishoEnvelope.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'sealRirekishoEnvelope';
    description: 'Seal a new resume envelope using the injected seal-fn, making personal data structurally unreadable to operators.';
    displayName: '封筒封入';
    modifiedEntities: {
      RirekishoEnvelope: {
        created: true;
        modified: false;
      };
    };
    parameters: sealRirekishoEnvelope.ParamsDefinition;
    rid: 'ri.action.seal-rirekisho-envelope';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'seal-rirekisho-envelope';

    signatures: sealRirekishoEnvelope.Signatures;
  };
  apiName: 'sealRirekishoEnvelope';
  type: 'action';
  unsanitizedApiName: 'seal-rirekisho-envelope';
  osdkMetadata: typeof $osdkMetadata;
}

export const sealRirekishoEnvelope: sealRirekishoEnvelope = {
  apiName: 'sealRirekishoEnvelope',
  type: 'action',
  unsanitizedApiName: 'seal-rirekisho-envelope',
  osdkMetadata: $osdkMetadata,
};
