import { sanitizeHtmlTags } from "../../Common/ValidationSchema";

export const validation = {
  name: {
    required: "Please provide a supplier name.",
    minLength: {
      value: 5,
      message: "Supplier name must be at least 5 characters.",
    },
    maxLength: {
      value: 40,
      message: "Supplier name must be short.",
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
  contactNumber: {
    required: "Please provide contact number.",
  },
  telephoneNumber: {
    required: "Please provide telephone number.",
    maxLength: {
      value: 16,
      message: "Number must be short.",
    },
  },
  address: {
    required: "Please provide address.",
    ...sanitizeHtmlTags(),
  },
  // Add validation rules for other fields...
};
