import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace deriveCohortProjection {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    countryCode: {
      displayName: 'CountryCode';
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
    iscoCode: {
      displayName: 'IscoCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    projectionId: {
      displayName: 'ProjectionId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    seniorityLevel: {
      displayName: 'SeniorityLevel';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    skillCount: {
      displayName: 'SkillCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
   * Derive a non-PII cohort projection from an envelope, enforcing k-anonymity thresholds and quota limits.
   */
  export interface Params {
    readonly countryCode: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly envelopeId?: ActionParam.PrimitiveType<'string'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly iscoCode: ActionParam.PrimitiveType<'string'>;

    readonly projectionId: ActionParam.PrimitiveType<'string'>;

    readonly seniorityLevel: ActionParam.PrimitiveType<'integer'>;

    readonly skillCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Derive a non-PII cohort projection from an envelope, enforcing k-anonymity thresholds and quota limits.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: deriveCohortProjection.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<deriveCohortProjection.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Derive a non-PII cohort projection from an envelope, enforcing k-anonymity thresholds and quota limits.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} countryCode
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} [envelopeId]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} iscoCode
 * @param {ActionParam.PrimitiveType<"string">} projectionId
 * @param {ActionParam.PrimitiveType<"integer">} seniorityLevel
 * @param {ActionParam.PrimitiveType<"integer">} [skillCount]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface deriveCohortProjection extends ActionDefinition<deriveCohortProjection.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'deriveCohortProjection';
    description: 'Derive a non-PII cohort projection from an envelope, enforcing k-anonymity thresholds and quota limits.';
    displayName: 'コホート射影導出';
    modifiedEntities: {
      CohortProjection: {
        created: true;
        modified: false;
      };
    };
    parameters: deriveCohortProjection.ParamsDefinition;
    rid: 'ri.action.derive-cohort-projection';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'derive-cohort-projection';

    signatures: deriveCohortProjection.Signatures;
  };
  apiName: 'deriveCohortProjection';
  type: 'action';
  unsanitizedApiName: 'derive-cohort-projection';
  osdkMetadata: typeof $osdkMetadata;
}

export const deriveCohortProjection: deriveCohortProjection = {
  apiName: 'deriveCohortProjection',
  type: 'action',
  unsanitizedApiName: 'derive-cohort-projection',
  osdkMetadata: $osdkMetadata,
};
