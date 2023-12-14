export const sanitizeHtmlTags = () => ({
  validate: (value) =>
    !/<(\/)?[a-z][\s\S]*>/i.test(value) || "HTML tags are not allowed.",
});

export const validationSchema = {
  companyName: {
    required: "Please provide a company name.",
    minLength: {
      value: 5,
      message: "Company name must be at least 5 characters.",
    },
    maxLength: {
      value: 40,
      message: "Company name must be short.",
    },
    ...sanitizeHtmlTags(),
  },
  name: {
    required: "Please provide a name.",
    minLength: {
      value: 5,
      message: "Name must be at least 5 characters.",
    },
    maxLength: {
      value: 40,
      message: "Name must be short.",
    },
    ...sanitizeHtmlTags(),
  },
  userName: {
    required: "Please provide a user name.",
    minLength: {
      value: 5,
      message: "UserName must be at least 5 characters.",
    },
    maxLength: {
      value: 40,
      message: "UserName must be short.",
    },
    ...sanitizeHtmlTags(),
  },
  email: {
    required: "Please provide an email address.",
    pattern: {
      value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,4}$/i,
      message: "Please provide a valid email address.",
    },
    maxLength: {
      value: 40,
      message: "Email must be short.",
    },
    ...sanitizeHtmlTags(),
  },
  phoneNumber: {
    required: "Please provide phone number.",
  },
  taxId: {
    required: "Please provide taxId.",
  },
  occupation: {
    required: "Please provide occupation.",
  },
  address: {
    required: "Please provide an address.",
    minLength: {
      value: 15,
      message: "address must be at least 15 characters.",
    },
    maxLength: {
      value: 50,
      message: "address must be short.",
    },
    ...sanitizeHtmlTags(),
  },
  password: {
    required: "Please provide a password.",
    minLength: {
      value: 3,
      message: "Password must be at least 3 characters.",
    },
    maxLength: {
      value: 5,
      message: "Password must be short.",
    },
    pattern: {
      value: /^[^\s]+$/,
      message: "Password should not contain space.",
    },
  },
  confirmPassword: {
    required: "Password not matched.",
  },
  PRODUCT_USE: {
    required: "Please provide product use.",
    minLength: {
      value: 5,
      message: "Product use must be at least 5 characters.",
    },
    ...sanitizeHtmlTags(),
  },
  MATERIAL_TYPE: {
    required: "Please select material type.",
  },
  MATERIAL_REFERENCE: {
    required: "Please provide material reference.",
    minLength: {
      value: 5,
      message: "Material reference must be at least 5 characters.",
    },
    ...sanitizeHtmlTags(),
  },
  PRODUCT_CODE: {
    required: "Please provide product code.",
    minLength: {
      value: 5,
      message: "Product code must be at least 5 characters.",
    },
  },
  Location: {
    required: "Please select location.",
  },
  Position: {
    required: "Please select position.",
  },
  Inventory_Unit: {
    required: "Please select unit of inventory.",
  },
  PRODUCT_DESCRIPTION: {
    required: "Please provide product description.",
    minLength: {
      value: 5,
      message: "Product description must be at least 5 characters.",
    },
    ...sanitizeHtmlTags(),
  },
  SelectOrderId: {
    required: "Order id is require",
  },
  OrderType: {
    required: "Please select a option",
  },
  Registered_user_company: {
    required: " Please provide Registered user company",
  },
  Applicant_area: {
    required: "Please select a option",
  },
  Supplier_detail: {
    required: "Please select a option",
  },
  Order_Status: {
    required: "Please select a option",
  },
  Quantity_unit: {
    required: "Please select a option",
  },
  totalquantity: {
    required: "Quantity is require",
  },
  OrderCurrency: {
    required: "Currency is require",
  },
  OrderAmount: {
    required: "Amount is require",
  },
  TotalQuantity: {
    required: "Quantity is require",
  },
  SpecialNote: {
    required: "Note is require",
  },
  // Add validation rules for other fields...
};
