const roles = [
  {
    id: "reservation-executive",

    name: "Reservation Executive",

    responsibilities: [
      "Create Leads",
      "Manage Workspace",
      "Generate Quotations",
      "Create Reservations",
    ],

    permissions: [
      "lead:create",
      "lead:update",

      "workspace:create",
      "workspace:update",

      "quotation:create",
      "quotation:view",

      "reservation:create",
    ],

    active: true,
  },

  {
    id: "operations",

    name: "Operations",

    responsibilities: [
      "Confirm Hotels",
      "Confirm Transport",
      "Issue Vouchers",
    ],

    permissions: [
      "reservation:view",
      "voucher:create",
    ],

    active: true,
  },

  {
    id: "accounts",

    name: "Accounts",

    responsibilities: [
      "Generate Invoice",
      "Record Payment",
    ],

    permissions: [
      "invoice:create",
      "payment:create",
    ],

    active: true,
  },

  {
    id: "contracting",

    name: "Contracting",

    responsibilities: [
      "Manage Suppliers",
      "Update Contracts",
      "Update Hotel Rates",
    ],

    permissions: [
      "supplier:update",
      "hotel:update",
      "transport:update",
    ],

    active: true,
  },

  {
    id: "administrator",

    name: "Administrator",

    responsibilities: [
      "System Administration",
    ],

    permissions: [
      "*",
    ],

    active: true,
  },
];

export default roles;