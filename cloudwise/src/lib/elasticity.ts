import { CLOUD_CONFIG } from "./config";

interface ElasticityInput {
  traffic: number[];
}

export function simulateElasticity(input: ElasticityInput) {
  const config = CLOUD_CONFIG;

  const vmOptions = [
    {
      name: "Small",
      capacity: config.PRICING.IAAS.SMALL.capacity,
      price: config.PRICING.IAAS.SMALL.price,
    },
    {
      name: "Medium",
      capacity: config.PRICING.IAAS.MEDIUM.capacity,
      price: config.PRICING.IAAS.MEDIUM.price,
    },
    {
      name: "Large",
      capacity: config.PRICING.IAAS.LARGE.capacity,
      price: config.PRICING.IAAS.LARGE.price,
    },
  ];

  const hourlyResults = input.traffic.map((traffic, index) => {
    const requiredCapacity =
      traffic / config.TARGET_UTILIZATION;

    const selectedVM =
      vmOptions.find(vm => vm.capacity >= requiredCapacity)
      || vmOptions[vmOptions.length - 1];

    const instances = Math.max(
      config.MIN_INSTANCES,
      Math.ceil(requiredCapacity / selectedVM.capacity)
    );

    const hourlyCost = instances * selectedVM.price;

    return {
      hour: `${String(index).padStart(2, "0")}:00`,
      traffic,
      vm: selectedVM.name,
      instances,
      hourlyCost,
    };
  });

  const monthlyCost =
    hourlyResults.reduce(
      (total, item) => total + item.hourlyCost,
      0
    ) * 30;

  const peakTraffic = Math.max(...input.traffic);

  const fixedVM =
    vmOptions.find(
      vm =>
        vm.capacity * config.TARGET_UTILIZATION >= peakTraffic
    ) || vmOptions[vmOptions.length - 1];

  const fixedInstances = Math.max(
    config.MIN_INSTANCES,
    Math.ceil(
      peakTraffic /
      (fixedVM.capacity * config.TARGET_UTILIZATION)
    )
  );

  const fixedMonthlyCost =
    fixedInstances *
    fixedVM.price *
    config.MONTHLY_HOURS;

  const savings = fixedMonthlyCost - monthlyCost;

  return {
    hourlyResults,
    monthlyCost,
    fixedMonthlyCost,
    savings,
    peakTraffic,
    fixedInstances,
    fixedVM: fixedVM.name,
  };
}