import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace calibrateEquipment {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    calibrationScore: {
      displayName: 'CalibrationScore';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
    equipmentId: {
      displayName: 'EquipmentId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    equipmentName: {
      displayName: 'EquipmentName';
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
    isSafetyCertified: {
      displayName: 'IsSafetyCertified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastCalibration: {
      displayName: 'LastCalibration';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    robotSetupStatus: {
      displayName: 'RobotSetupStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
   * Initiate a robot-assisted calibration cycle for exercise equipment, updating calibration score and timestamp.
   */
  export interface Params {
    readonly calibrationScore?: ActionParam.PrimitiveType<'double'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly equipmentId: ActionParam.PrimitiveType<'string'>;

    readonly equipmentName: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isSafetyCertified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastCalibration: ActionParam.PrimitiveType<'timestamp'>;

    readonly robotSetupStatus: ActionParam.PrimitiveType<'string'>;

    readonly sessionId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Initiate a robot-assisted calibration cycle for exercise equipment, updating calibration score and timestamp.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: calibrateEquipment.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<calibrateEquipment.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Initiate a robot-assisted calibration cycle for exercise equipment, updating calibration score and timestamp.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} [calibrationScore]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} equipmentId
 * @param {ActionParam.PrimitiveType<"string">} equipmentName
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isSafetyCertified]
 * @param {ActionParam.PrimitiveType<"timestamp">} lastCalibration
 * @param {ActionParam.PrimitiveType<"string">} robotSetupStatus
 * @param {ActionParam.PrimitiveType<"string">} [sessionId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface calibrateEquipment extends ActionDefinition<calibrateEquipment.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'calibrateEquipment';
    description: 'Initiate a robot-assisted calibration cycle for exercise equipment, updating calibration score and timestamp.';
    displayName: 'Calibrate Equipment';
    modifiedEntities: {
      ExerciseEquipment: {
        created: true;
        modified: false;
      };
    };
    parameters: calibrateEquipment.ParamsDefinition;
    rid: 'ri.action.calibrate-equipment';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'calibrate-equipment';

    signatures: calibrateEquipment.Signatures;
  };
  apiName: 'calibrateEquipment';
  type: 'action';
  unsanitizedApiName: 'calibrate-equipment';
  osdkMetadata: typeof $osdkMetadata;
}

export const calibrateEquipment: calibrateEquipment = {
  apiName: 'calibrateEquipment',
  type: 'action',
  unsanitizedApiName: 'calibrate-equipment',
  osdkMetadata: $osdkMetadata,
};
