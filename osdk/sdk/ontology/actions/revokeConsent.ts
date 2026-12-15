import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace revokeConsent {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    consentId: {
      displayName: 'ConsentId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    consentType: {
      displayName: 'ConsentType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    consentVersion: {
      displayName: 'ConsentVersion';
      multiplicity: false;
      nullable: true;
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
    grantedAt: {
      displayName: 'GrantedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    isRobotAssistPermitted: {
      displayName: 'IsRobotAssistPermitted';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    revokedAt: {
      displayName: 'RevokedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    sessionId: {
      displayName: 'SessionId';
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
   * Revoke an active consent record, setting the revokedAt timestamp and halting any robot-assist permissions.
   */
  export interface Params {
    readonly consentId: ActionParam.PrimitiveType<'string'>;

    readonly consentType: ActionParam.PrimitiveType<'string'>;

    readonly consentVersion?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly grantedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly isRobotAssistPermitted?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly revokedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly sessionId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Revoke an active consent record, setting the revokedAt timestamp and halting any robot-assist permissions.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: revokeConsent.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<revokeConsent.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Revoke an active consent record, setting the revokedAt timestamp and halting any robot-assist permissions.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} consentId
 * @param {ActionParam.PrimitiveType<"string">} consentType
 * @param {ActionParam.PrimitiveType<"string">} [consentVersion]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} grantedAt
 * @param {ActionParam.PrimitiveType<"boolean">} [isRobotAssistPermitted]
 * @param {ActionParam.PrimitiveType<"timestamp">} revokedAt
 * @param {ActionParam.PrimitiveType<"string">} [sessionId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface revokeConsent extends ActionDefinition<revokeConsent.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'revokeConsent';
    description: 'Revoke an active consent record, setting the revokedAt timestamp and halting any robot-assist permissions.';
    displayName: 'Revoke Consent';
    modifiedEntities: {
      ConsentRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: revokeConsent.ParamsDefinition;
    rid: 'ri.action.revoke-consent';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'revoke-consent';

    signatures: revokeConsent.Signatures;
  };
  apiName: 'revokeConsent';
  type: 'action';
  unsanitizedApiName: 'revoke-consent';
  osdkMetadata: typeof $osdkMetadata;
}

export const revokeConsent: revokeConsent = {
  apiName: 'revokeConsent',
  type: 'action',
  unsanitizedApiName: 'revoke-consent',
  osdkMetadata: $osdkMetadata,
};
