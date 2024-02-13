import { sanitizeHtmlTags } from "../../Common/ValidationSchema";

export const validation = {
  companyName: {
    required: "Select company name",
    ...sanitizeHtmlTags(),
  },
  driverName: {
    required: "Select driver name",
    ...sanitizeHtmlTags(),
  },
  vehicleLicence: {
    required: "Enter vehicle licence plate",
    ...sanitizeHtmlTags(),
  },
  vehicleLable: {
    required: "Enter vehicle lable",
    ...sanitizeHtmlTags(),
  },
  deliveryDate: {
    required: "Enter delivery date",
    ...sanitizeHtmlTags(),
  },
  receiverName: {
    required: "Enter receiver name",
    ...sanitizeHtmlTags(),
  },
  location: {
    required: "Select a location",
    ...sanitizeHtmlTags(),
  },
};
