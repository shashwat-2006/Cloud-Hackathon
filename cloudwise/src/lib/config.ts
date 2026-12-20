export const CLOUD_CONFIG = {

  MONTHLY_HOURS: 720,

  TARGET_UTILIZATION: 0.70,

  MIN_INSTANCES: 1,

  SCALE_UP_DELAY: 1,

  PRICING: {

    IAAS: {
      SMALL: {
        price: 4,
        capacity: 100,
      },

      MEDIUM: {
        price: 8,
        capacity: 200,
      },

      LARGE: {
        price: 16,
        capacity: 400,
      },
    },

    RESERVED_DISCOUNT: 0.40,

    PAAS: {
      price: 6,
      capacity: 150,
    },

    SAAS: {
      pricePerUser: 150,
    },

    STORAGE: 2,

    DATA_TRANSFER: 5,

    ON_PREMISE: {
      serverCost: 240000,
      lifetimeMonths: 36,
      monthlyMaintenance: 3000,
      capacity: 400,
    },

  },

};