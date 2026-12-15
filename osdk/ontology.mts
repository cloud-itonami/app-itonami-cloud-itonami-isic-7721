import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-7721 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objRentalEquipment = defineObject({
  apiName: "RentalEquipment",
  displayName: "Rental Equipment Item",
  pluralDisplayName: "Rental Equipment Items",
  description: "A recreational or sports good available for rent, such as skis, bicycles, kayaks, or camping gear.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    equipmentCategory: str(),
    manufacturer: str(),
    modelDesignation: str(),
    lastInspectionDate: ts(),
    inspectionStatus: str(),
    dailyRentalRate: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRentalAgreement = defineObject({
  apiName: "RentalAgreement",
  displayName: "Rental Agreement",
  pluralDisplayName: "Rental Agreements",
  description: "A contractual agreement between the rental shop and a renter for the use of recreational equipment.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    renterIdentityRef: str(),
    startDate: ts(),
    endDate: ts(),
    totalCharged: dbl(),
    waiverSigned: bool(),
    agreementStatus: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSafetyInspectionRecord = defineObject({
  apiName: "SafetyInspectionRecord",
  displayName: "Safety Inspection Record",
  pluralDisplayName: "Safety Inspection Records",
  description: "A record of a robotics-assisted or manual safety inspection performed on rental equipment.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    inspectionType: str(),
    inspectorIdentityRef: str(),
    roboticsAssisted: bool(),
    defectsFound: int(),
    inspectionResult: str(),
    inspectionTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLiabilityWaiver = defineObject({
  apiName: "LiabilityWaiver",
  displayName: "Liability Waiver",
  pluralDisplayName: "Liability Waivers",
  description: "A consumer-protection waiver document signed by the renter acknowledging risks of recreational activity.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    waiverVersion: str(),
    signedAt: ts(),
    riskAcknowledged: bool(),
    emergencyContactProvided: bool(),
    waiverScope: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objReconciliationRecord = defineObject({
  apiName: "ReconciliationRecord",
  displayName: "Rental Reconciliation Record",
  pluralDisplayName: "Rental Reconciliation Records",
  description: "A record reconciling equipment condition, charges, and deposit at checkout or return.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    reconciliationType: str(),
    depositAmount: dbl(),
    damageAssessment: str(),
    reconciledAt: ts(),
    disputeFlagged: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objQualifiedOperator = defineObject({
  apiName: "QualifiedOperator",
  displayName: "Qualified Operator",
  pluralDisplayName: "Qualified Operators",
  description: "A person qualified to perform equipment safety inspections and manage rental operations.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    operatorName: str(),
    certificationLevel: str(),
    certifiedAt: ts(),
    activeStatus: bool(),
    roboticsProficiency: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkEquipmentInspectedBy = defineLink({
  apiName: "equipmentInspectedBy",
  one: {
    object: objSafetyInspectionRecord,
    metadata: {
      apiName: "inspections",
      displayName: "inspections",
      pluralDisplayName: "inspections",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRentalEquipment,
    metadata: {
      apiName: "inspectedEquipment",
      displayName: "inspectedEquipment",
      pluralDisplayName: "inspectedEquipment",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAgreementCoversEquipment = defineLink({
  apiName: "agreementCoversEquipment",
  one: {
    object: objRentalAgreement,
    metadata: {
      apiName: "agreements",
      displayName: "agreements",
      pluralDisplayName: "agreements",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRentalEquipment,
    metadata: {
      apiName: "coveredEquipment",
      displayName: "coveredEquipment",
      pluralDisplayName: "coveredEquipment",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAgreementRequiresWaiver = defineLink({
  apiName: "agreementRequiresWaiver",
  one: {
    object: objRentalAgreement,
    metadata: {
      apiName: "agreementsViaAgreementRequiresWaiver",
      displayName: "agreementsViaAgreementRequiresWaiver",
      pluralDisplayName: "agreementsViaAgreementRequiresWaiver",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLiabilityWaiver,
    metadata: {
      apiName: "requiredWaivers",
      displayName: "requiredWaivers",
      pluralDisplayName: "requiredWaivers",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOperatorPerformedInspection = defineLink({
  apiName: "operatorPerformedInspection",
  one: {
    object: objQualifiedOperator,
    metadata: {
      apiName: "performedInspections",
      displayName: "performedInspections",
      pluralDisplayName: "performedInspections",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSafetyInspectionRecord,
    metadata: {
      apiName: "performingOperator",
      displayName: "performingOperator",
      pluralDisplayName: "performingOperator",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAgreementReconciledBy = defineLink({
  apiName: "agreementReconciledBy",
  one: {
    object: objRentalAgreement,
    metadata: {
      apiName: "agreementsViaAgreementReconciledBy",
      displayName: "agreementsViaAgreementReconciledBy",
      pluralDisplayName: "agreementsViaAgreementReconciledBy",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objReconciliationRecord,
    metadata: {
      apiName: "reconciliationRecords",
      displayName: "reconciliationRecords",
      pluralDisplayName: "reconciliationRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterRentalEquipment = defineCreateObjectAction({
  objectType: objRentalEquipment,
  apiName: "register-rental-equipment",
  displayName: "Register Rental Equipment",
  description: "Register a new recreational or sports good item into the rental inventory.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    equipmentCategory: reqStr(),
    manufacturer: reqStr(),
    modelDesignation: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionInitiateRentalAgreement = defineCreateObjectAction({
  objectType: objRentalAgreement,
  apiName: "initiate-rental-agreement",
  displayName: "Initiate Rental Agreement",
  description: "Create a new rental agreement linking a renter to selected equipment.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    renterIdentityRef: reqStr(),
    startDate: reqTs(),
    endDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPerformSafetyInspection = defineCreateObjectAction({
  objectType: objSafetyInspectionRecord,
  apiName: "perform-safety-inspection",
  displayName: "Perform Safety Inspection",
  description: "Record a robotics-assisted or manual safety inspection on equipment.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    inspectionType: reqStr(),
    inspectorIdentityRef: reqStr(),
    roboticsAssisted: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionExecuteLiabilityWaiver = defineCreateObjectAction({
  objectType: objLiabilityWaiver,
  apiName: "execute-liability-waiver",
  displayName: "Execute Liability Waiver",
  description: "Record the renter's signature on the liability waiver for the rental.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    waiverVersion: reqStr(),
    signedAt: reqTs(),
    riskAcknowledged: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCompleteReconciliation = defineCreateObjectAction({
  objectType: objReconciliationRecord,
  apiName: "complete-reconciliation",
  displayName: "Complete Rental Reconciliation",
  description: "Finalize the checkout or return reconciliation including deposit and damage assessment.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    reconciliationType: reqStr(),
    depositAmount: reqDbl(),
    damageAssessment: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCertifyQualifiedOperator = defineCreateObjectAction({
  objectType: objQualifiedOperator,
  apiName: "certify-qualified-operator",
  displayName: "Certify Qualified Operator",
  description: "Register or renew a qualified operator's certification for inspection duties.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    operatorName: reqStr(),
    certificationLevel: reqStr(),
    certifiedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
