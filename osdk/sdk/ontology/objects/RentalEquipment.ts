import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { SafetyInspectionRecord } from './SafetyInspectionRecord.js';
import type { RentalAgreement } from './RentalAgreement.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace RentalEquipment {
  export type PropertyKeys =
    | 'createdAt'
    | 'dailyRentalRate'
    | 'egressPermitted'
    | 'entityId'
    | 'equipmentCategory'
    | 'executionMode'
    | 'governanceStatus'
    | 'inspectionStatus'
    | 'lastInspectionDate'
    | 'manufacturer'
    | 'modelDesignation'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly coveredEquipment: $SingleLinkAccessor<RentalAgreement>;
    readonly inspectedEquipment: $SingleLinkAccessor<SafetyInspectionRecord>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DailyRentalRate'
     */
    readonly dailyRentalRate: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'EquipmentCategory'
     */
    readonly equipmentCategory: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'InspectionStatus'
     */
    readonly inspectionStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastInspectionDate'
     */
    readonly lastInspectionDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Manufacturer'
     */
    readonly manufacturer: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ModelDesignation'
     */
    readonly modelDesignation: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<RentalEquipment, RentalEquipment.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RentalEquipment.Props = keyof RentalEquipment.Props,
  > = $Osdk.Instance<RentalEquipment, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RentalEquipment.Props = keyof RentalEquipment.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface RentalEquipment extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'RentalEquipment';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: RentalEquipment.ObjectSet;
    props: RentalEquipment.Props;
    linksType: RentalEquipment.Links;
    strictProps: RentalEquipment.StrictProps;
    requiredProps: 'entityId';
    apiName: 'RentalEquipment';
    description: 'A recreational or sports good available for rent, such as skis, bicycles, kayaks, or camping gear.';
    displayName: 'Rental Equipment Item';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      coveredEquipment: $ObjectMetadata.Link<RentalAgreement, false>;
      inspectedEquipment: $ObjectMetadata.Link<SafetyInspectionRecord, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DailyRentalRate'
       */
      dailyRentalRate: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EquipmentCategory'
       */
      equipmentCategory: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'InspectionStatus'
       */
      inspectionStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastInspectionDate'
       */
      lastInspectionDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Manufacturer'
       */
      manufacturer: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ModelDesignation'
       */
      modelDesignation: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.RentalEquipment';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const RentalEquipment = {
  type: 'object',
  apiName: 'RentalEquipment',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.RentalEquipment',
  },
} satisfies RentalEquipment & { internalDoNotUseMetadata: { rid: string } } as RentalEquipment;
