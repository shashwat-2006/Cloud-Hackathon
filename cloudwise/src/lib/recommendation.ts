export interface WorkloadInput {
  name: string;
  users: number;
  storage: number;
  dataOut: number;
  osControl: boolean;
  campusData: boolean;
}

export interface Recommendation {
  serviceModel: string;
  deploymentModel: string;
  serviceReason: string;
  deploymentReason: string;
}

export function getRecommendation(
  input: WorkloadInput
): Recommendation {

  // SERVICE MODEL DECISION

  let serviceModel = "";
  let serviceReason = "";

  if (input.osControl) {
    serviceModel = "IaaS";

    serviceReason =
      "Your workload requires OS-level control. IaaS provides control over the operating system and virtual machines.";
  } else {
    serviceModel = "PaaS";

    serviceReason =
      "Your workload does not require OS-level control. PaaS allows you to focus on application development without managing the underlying operating system.";
  }

  // DEPLOYMENT MODEL DECISION

  let deploymentModel = "";
  let deploymentReason = "";

  if (input.campusData) {
    deploymentModel = "Private Cloud";

    deploymentReason =
      "Your data must stay on campus. A private cloud provides a dedicated environment for your campus data.";
  } else {
    deploymentModel = "Public Cloud";

    deploymentReason =
      "Your workload does not require campus-only data storage. A public cloud is a suitable deployment option.";
  }

  return {
    serviceModel,
    deploymentModel,
    serviceReason,
    deploymentReason,
  };
}