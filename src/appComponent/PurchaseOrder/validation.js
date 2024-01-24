import { sanitizeHtmlTags } from "../../Common/ValidationSchema";

export const validation = {
  BL_BOOKING: {
    required: "Enter BL or booking",
    ...sanitizeHtmlTags(),
  },
  POL: {
    required: "Enter POL",
    ...sanitizeHtmlTags(),
  },
  SHIPPING_LINE: {
    required: "Enter shipping line",
    ...sanitizeHtmlTags(),
  },
  VESSEL: {
    required: "Enter vessel",
    ...sanitizeHtmlTags(),
  },
  INVOICE_NUMBER: {
    required: "Enter invoice number",
    ...sanitizeHtmlTags(),
  },
  POD: {
    required: "Enter POD",
    ...sanitizeHtmlTags(),
  },
  ETD_DATE: {
    required: "Enter ETD date",
    ...sanitizeHtmlTags(),
  },
  ETA_DATE: {
    required: "Enter ETA date",
    ...sanitizeHtmlTags(),
  },
  DELIVERY_DATE: {
    required: "Enter delivery date",
    ...sanitizeHtmlTags(),
  },
};
