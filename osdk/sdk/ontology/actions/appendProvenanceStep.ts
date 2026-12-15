import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace appendProvenanceStep {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    chainId: {
      displayName: 'ChainId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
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
    sourceEnvelopeId: {
      displayName: 'SourceEnvelopeId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    targetProjectionId: {
      displayName: 'TargetProjectionId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    transformStep: {
      displayName: 'TransformStep';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    transformType: {
      displayName: 'TransformType';
      multiplicity: false;
      nullable: true;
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
   * Append a new transformation step to the provenance chain, linking source envelope to derived projection.
   */
  export interface Params {
    readonly chainId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly envelopeId?: ActionParam.PrimitiveType<'string'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly sourceEnvelopeId: ActionParam.PrimitiveType<'string'>;

    readonly targetProjectionId: ActionParam.PrimitiveType<'string'>;

    readonly transformStep: ActionParam.PrimitiveType<'integer'>;

    readonly transformType?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Append a new transformation step to the provenance chain, linking source envelope to derived projection.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: appendProvenanceStep.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<appendProvenanceStep.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Append a new transformation step to the provenance chain, linking source envelope to derived projection.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} chainId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} [envelopeId]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} sourceEnvelopeId
 * @param {ActionParam.PrimitiveType<"string">} targetProjectionId
 * @param {ActionParam.PrimitiveType<"integer">} transformStep
 * @param {ActionParam.PrimitiveType<"string">} [transformType]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface appendProvenanceStep extends ActionDefinition<appendProvenanceStep.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'appendProvenanceStep';
    description: 'Append a new transformation step to the provenance chain, linking source envelope to derived projection.';
    displayName: '来歴ステップ追加';
    modifiedEntities: {
      ProvenanceChain: {
        created: true;
        modified: false;
      };
    };
    parameters: appendProvenanceStep.ParamsDefinition;
    rid: 'ri.action.append-provenance-step';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'append-provenance-step';

    signatures: appendProvenanceStep.Signatures;
  };
  apiName: 'appendProvenanceStep';
  type: 'action';
  unsanitizedApiName: 'append-provenance-step';
  osdkMetadata: typeof $osdkMetadata;
}

export const appendProvenanceStep: appendProvenanceStep = {
  apiName: 'appendProvenanceStep',
  type: 'action',
  unsanitizedApiName: 'append-provenance-step',
  osdkMetadata: $osdkMetadata,
};
