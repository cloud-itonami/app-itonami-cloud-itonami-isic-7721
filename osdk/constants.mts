export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-7721" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-772-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.recreationalgoodsrentalops" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic7721" as const;
export const ONTOLOGY_DISPLAY_NAME = "Community Recreational Goods Rental Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC Rev.5 7721 community recreational and sports goods rental operations covering equipment inspection, waiver management, and rental reconciliation." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/recreational-goods-rental-ops-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "RentalEquipment": "entityId",
  "RentalAgreement": "entityId",
  "SafetyInspectionRecord": "entityId",
  "LiabilityWaiver": "entityId",
  "ReconciliationRecord": "entityId",
  "QualifiedOperator": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-rental-equipment": {
    "objectType": "RentalEquipment",
    "primaryKey": "entityId"
  },
  "initiate-rental-agreement": {
    "objectType": "RentalAgreement",
    "primaryKey": "entityId"
  },
  "perform-safety-inspection": {
    "objectType": "SafetyInspectionRecord",
    "primaryKey": "entityId"
  },
  "execute-liability-waiver": {
    "objectType": "LiabilityWaiver",
    "primaryKey": "entityId"
  },
  "complete-reconciliation": {
    "objectType": "ReconciliationRecord",
    "primaryKey": "entityId"
  },
  "certify-qualified-operator": {
    "objectType": "QualifiedOperator",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
