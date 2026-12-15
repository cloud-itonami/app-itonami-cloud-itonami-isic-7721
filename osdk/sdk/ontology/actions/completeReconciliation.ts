import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace completeReconciliation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    damageAssessment: {
      displayName: 'DamageAssessment';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    depositAmount: {
      displayName: 'DepositAmount';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    disputeFlagged: {
      displayName: 'DisputeFlagged';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
    reconciledAt: {
      displayName: 'ReconciledAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    reconciliationType: {
      displayName: 'ReconciliationType';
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
   * Finalize the checkout or return reconciliation including deposit and damage assessment.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly damageAssessment: ActionParam.PrimitiveType<'string'>;

    readonly depositAmount: ActionParam.PrimitiveType<'double'>;

    readonly disputeFlagged?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly reconciledAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly reconciliationType: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Finalize the checkout or return reconciliation including deposit and damage assessment.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: completeReconciliation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<completeReconciliation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Finalize the checkout or return reconciliation including deposit and damage assessment.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} damageAssessment
 * @param {ActionParam.PrimitiveType<"double">} depositAmount
 * @param {ActionParam.PrimitiveType<"boolean">} [disputeFlagged]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [reconciledAt]
 * @param {ActionParam.PrimitiveType<"string">} reconciliationType
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface completeReconciliation extends ActionDefinition<completeReconciliation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'completeReconciliation';
    description: 'Finalize the checkout or return reconciliation including deposit and damage assessment.';
    displayName: 'Complete Rental Reconciliation';
    modifiedEntities: {
      ReconciliationRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: completeReconciliation.ParamsDefinition;
    rid: 'ri.action.complete-reconciliation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'complete-reconciliation';

    signatures: completeReconciliation.Signatures;
  };
  apiName: 'completeReconciliation';
  type: 'action';
  unsanitizedApiName: 'complete-reconciliation';
  osdkMetadata: typeof $osdkMetadata;
}

export const completeReconciliation: completeReconciliation = {
  apiName: 'completeReconciliation',
  type: 'action',
  unsanitizedApiName: 'complete-reconciliation',
  osdkMetadata: $osdkMetadata,
};
