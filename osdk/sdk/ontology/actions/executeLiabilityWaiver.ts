import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace executeLiabilityWaiver {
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
    emergencyContactProvided: {
      displayName: 'EmergencyContactProvided';
      multiplicity: false;
      nullable: true;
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
    riskAcknowledged: {
      displayName: 'RiskAcknowledged';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    signedAt: {
      displayName: 'SignedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    waiverScope: {
      displayName: 'WaiverScope';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    waiverVersion: {
      displayName: 'WaiverVersion';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Record the renter's signature on the liability waiver for the rental.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly emergencyContactProvided?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly riskAcknowledged: ActionParam.PrimitiveType<'boolean'>;

    readonly signedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly waiverScope?: ActionParam.PrimitiveType<'string'> | null;

    readonly waiverVersion: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record the renter's signature on the liability waiver for the rental.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: executeLiabilityWaiver.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<executeLiabilityWaiver.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Record the renter's signature on the liability waiver for the rental.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"boolean">} [emergencyContactProvided]
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} riskAcknowledged
 * @param {ActionParam.PrimitiveType<"timestamp">} signedAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} [waiverScope]
 * @param {ActionParam.PrimitiveType<"string">} waiverVersion
 */
export interface executeLiabilityWaiver extends ActionDefinition<executeLiabilityWaiver.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'executeLiabilityWaiver';
    description: "Record the renter's signature on the liability waiver for the rental.";
    displayName: 'Execute Liability Waiver';
    modifiedEntities: {
      LiabilityWaiver: {
        created: true;
        modified: false;
      };
    };
    parameters: executeLiabilityWaiver.ParamsDefinition;
    rid: 'ri.action.execute-liability-waiver';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'execute-liability-waiver';

    signatures: executeLiabilityWaiver.Signatures;
  };
  apiName: 'executeLiabilityWaiver';
  type: 'action';
  unsanitizedApiName: 'execute-liability-waiver';
  osdkMetadata: typeof $osdkMetadata;
}

export const executeLiabilityWaiver: executeLiabilityWaiver = {
  apiName: 'executeLiabilityWaiver',
  type: 'action',
  unsanitizedApiName: 'execute-liability-waiver',
  osdkMetadata: $osdkMetadata,
};
