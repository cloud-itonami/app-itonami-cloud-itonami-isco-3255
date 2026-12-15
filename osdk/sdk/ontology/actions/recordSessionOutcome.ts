import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordSessionOutcome {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    durationMinutes: {
      displayName: 'DurationMinutes';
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
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    exercisePlanId: {
      displayName: 'ExercisePlanId';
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
    outcomeScore: {
      displayName: 'OutcomeScore';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    sessionDate: {
      displayName: 'SessionDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    sessionId: {
      displayName: 'SessionId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sessionStatus: {
      displayName: 'SessionStatus';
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
   * Record the final outcome score and set session status to completed after a physiotherapy session concludes.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly durationMinutes: ActionParam.PrimitiveType<'integer'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly exercisePlanId: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly outcomeScore?: ActionParam.PrimitiveType<'double'> | null;

    readonly sessionDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly sessionId: ActionParam.PrimitiveType<'string'>;

    readonly sessionStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record the final outcome score and set session status to completed after a physiotherapy session concludes.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordSessionOutcome.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordSessionOutcome.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Record the final outcome score and set session status to completed after a physiotherapy session concludes.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"integer">} durationMinutes
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} exercisePlanId
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} [outcomeScore]
 * @param {ActionParam.PrimitiveType<"timestamp">} sessionDate
 * @param {ActionParam.PrimitiveType<"string">} sessionId
 * @param {ActionParam.PrimitiveType<"string">} [sessionStatus]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordSessionOutcome extends ActionDefinition<recordSessionOutcome.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordSessionOutcome';
    description: 'Record the final outcome score and set session status to completed after a physiotherapy session concludes.';
    displayName: 'Record Session Outcome';
    modifiedEntities: {
      PhysiotherapySession: {
        created: true;
        modified: false;
      };
    };
    parameters: recordSessionOutcome.ParamsDefinition;
    rid: 'ri.action.record-session-outcome';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-session-outcome';

    signatures: recordSessionOutcome.Signatures;
  };
  apiName: 'recordSessionOutcome';
  type: 'action';
  unsanitizedApiName: 'record-session-outcome';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordSessionOutcome: recordSessionOutcome = {
  apiName: 'recordSessionOutcome',
  type: 'action',
  unsanitizedApiName: 'record-session-outcome',
  osdkMetadata: $osdkMetadata,
};
