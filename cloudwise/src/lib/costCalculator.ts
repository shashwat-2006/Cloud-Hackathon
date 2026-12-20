import { CLOUD_CONFIG } from "./config";

interface CostInput {
  users: number;
  storage: number;
  dataOut: number;
  traffic: number[];
}

function getInstances(
  peakTraffic: number,
  capacity: number
) {
  return Math.max(
    CLOUD_CONFIG.MIN_INSTANCES,
    Math.ceil(
      peakTraffic /
      (capacity * CLOUD_CONFIG.TARGET_UTILIZATION)
    )
  );
}

export function calculateCloudCosts(input: CostInput) {

  const config = CLOUD_CONFIG;

  // Find peak traffic
  const peakTraffic = Math.max(...input.traffic);

  // STORAGE COST
  const storageCost =
    input.storage * config.PRICING.STORAGE;

  // DATA TRANSFER COST
  const transferCost =
    input.dataOut * config.PRICING.DATA_TRANSFER;

  // SELECT SMALLEST SUITABLE IAAS VM
  let selectedVM = config.PRICING.IAAS.LARGE;

  let vmName = "Large";

  if (
    peakTraffic <=
    config.PRICING.IAAS.SMALL.capacity *
    config.TARGET_UTILIZATION
  ) {
    selectedVM = config.PRICING.IAAS.SMALL;
    vmName = "Small";

  } else if (
    peakTraffic <=
    config.PRICING.IAAS.MEDIUM.capacity *
    config.TARGET_UTILIZATION
  ) {
    selectedVM = config.PRICING.IAAS.MEDIUM;
    vmName = "Medium";
  }

  // IAAS INSTANCES
  const iaasInstances = getInstances(
    peakTraffic,
    selectedVM.capacity
  );

  const iaasCompute =
    iaasInstances *
    selectedVM.price *
    config.MONTHLY_HOURS;

  const iaasStorage = storageCost;
  const iaasTransfer = transferCost;

  const iaasTotal =
    iaasCompute + iaasStorage + iaasTransfer;

  // RESERVED IAAS
  const reservedCompute =
    iaasCompute *
    (1 - config.PRICING.RESERVED_DISCOUNT);

  const reservedTotal =
    reservedCompute + storageCost + transferCost;

  // PAAS
  const paasInstances = getInstances(
    peakTraffic,
    config.PRICING.PAAS.capacity
  );

  const paasCompute =
    paasInstances *
    config.PRICING.PAAS.price *
    config.MONTHLY_HOURS;

  const paasTotal =
    paasCompute + storageCost + transferCost;

  // SAAS
  const saasCompute =
    input.users *
    config.PRICING.SAAS.pricePerUser;

  const saasTotal =
    saasCompute + storageCost + transferCost;

  // ON PREMISE
  const onPremiseCompute =
    config.PRICING.ON_PREMISE.serverCost /
    config.PRICING.ON_PREMISE.lifetimeMonths +
    config.PRICING.ON_PREMISE.monthlyMaintenance;

  const onPremiseTotal =
    onPremiseCompute + storageCost + transferCost;

  return {

    peakTraffic,

    selectedVM: vmName,

    breakdown: {

      onDemandIaaS: {
        compute: iaasCompute,
        storage: iaasStorage,
        transfer: iaasTransfer,
        total: iaasTotal,
      },

      reservedIaaS: {
        compute: reservedCompute,
        storage: storageCost,
        transfer: transferCost,
        total: reservedTotal,
      },

      paas: {
        compute: paasCompute,
        storage: storageCost,
        transfer: transferCost,
        total: paasTotal,
      },

      saas: {
        compute: saasCompute,
        storage: storageCost,
        transfer: transferCost,
        total: saasTotal,
      },

      onPremise: {
        compute: onPremiseCompute,
        storage: storageCost,
        transfer: transferCost,
        total: onPremiseTotal,
      },

    },

  };

}