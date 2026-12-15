import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace performSafetyInspection {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    defectsFound: {
      displayName: 'DefectsFound';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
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
    inspectionResult: {
      displayName: 'InspectionResult';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    inspectionTimestamp: {
      displayName: 'InspectionTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    inspectionType: {
      displayName: 'InspectionType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    inspectorIdentityRef: {
      displayName: 'InspectorIdentityRef';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    roboticsAssisted: {
      displayName: 'RoboticsAssisted';
      multiplicity: false;
      nullable: false;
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
   * Record a robotics-assisted or manual safety inspection on equipment.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly defectsFound?: ActionParam.PrimitiveType<'integer'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly inspectionResult?: ActionParam.PrimitiveType<'string'> | null;

    readonly inspectionTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly inspectionType: ActionParam.PrimitiveType<'string'>;

    readonly inspectorIdentityRef: ActionParam.PrimitiveType<'string'>;

    readonly roboticsAssisted: ActionParam.PrimitiveType<'boolean'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record a robotics-assisted or manual safety inspection on equipment.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: performSafetyInspection.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<performSafetyInspection.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Record a robotics-assisted or manual safety inspection on equipment.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"integer">} [defectsFound]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [inspectionResult]
 * @param {ActionParam.PrimitiveType<"timestamp">} [inspectionTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} inspectionType
 * @param {ActionParam.PrimitiveType<"string">} inspectorIdentityRef
 * @param {ActionParam.PrimitiveType<"boolean">} roboticsAssisted
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface performSafetyInspection extends ActionDefinition<performSafetyInspection.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'performSafetyInspection';
    description: 'Record a robotics-assisted or manual safety inspection on equipment.';
    displayName: 'Perform Safety Inspection';
    modifiedEntities: {
      SafetyInspectionRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: performSafetyInspection.ParamsDefinition;
    rid: 'ri.action.perform-safety-inspection';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'perform-safety-inspection';

    signatures: performSafetyInspection.Signatures;
  };
  apiName: 'performSafetyInspection';
  type: 'action';
  unsanitizedApiName: 'perform-safety-inspection';
  osdkMetadata: typeof $osdkMetadata;
}

export const performSafetyInspection: performSafetyInspection = {
  apiName: 'performSafetyInspection',
  type: 'action',
  unsanitizedApiName: 'perform-safety-inspection',
  osdkMetadata: $osdkMetadata,
};
