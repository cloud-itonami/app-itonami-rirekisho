import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordDisclosureEvent {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    accessedAt: {
      displayName: 'AccessedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    accessOutcome: {
      displayName: 'AccessOutcome';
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
    disclosureId: {
      displayName: 'DisclosureId';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isAuthorized: {
      displayName: 'IsAuthorized';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
   * Record an access attempt on an envelope surface, capturing outcome and authorization status.
   */
  export interface Params {
    readonly accessedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly accessOutcome: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly disclosureId: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly envelopeId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isAuthorized?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record an access attempt on an envelope surface, capturing outcome and authorization status.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordDisclosureEvent.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordDisclosureEvent.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Record an access attempt on an envelope surface, capturing outcome and authorization status.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} accessedAt
 * @param {ActionParam.PrimitiveType<"string">} accessOutcome
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} disclosureId
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} envelopeId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isAuthorized]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordDisclosureEvent extends ActionDefinition<recordDisclosureEvent.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordDisclosureEvent';
    description: 'Record an access attempt on an envelope surface, capturing outcome and authorization status.';
    displayName: '開示記録';
    modifiedEntities: {
      DisclosureRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: recordDisclosureEvent.ParamsDefinition;
    rid: 'ri.action.record-disclosure-event';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-disclosure-event';

    signatures: recordDisclosureEvent.Signatures;
  };
  apiName: 'recordDisclosureEvent';
  type: 'action';
  unsanitizedApiName: 'record-disclosure-event';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordDisclosureEvent: recordDisclosureEvent = {
  apiName: 'recordDisclosureEvent',
  type: 'action',
  unsanitizedApiName: 'record-disclosure-event',
  osdkMetadata: $osdkMetadata,
};
