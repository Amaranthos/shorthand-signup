import type { HTMLInputTypeAttribute } from "react";
import type { RegisterOptions } from "react-hook-form";
import { PricingPlan } from "./PricingPlan";

export const pages: FieldId[][] = [
  ["email", "password", "name", "tnc", "mailingList"],
  ["orgName", "orgSize", "orgCat", "userRole", "invitees", "pricingPlan"],
];

export type Fields = {
  email: string;
  password: string;
  name: string;
  orgName: string;
  orgSize: string;
  orgCat: string;
  userRole: string;
  invitees: string;
  pricingPlan: string;
  tnc: boolean;
  mailingList: boolean;
};

export type FieldId = keyof Fields;

export type FieldConfig = {
  label: string;
  options: Partial<RegisterOptions<Fields, FieldId>>;
} & (
  | {
      type: Omit<HTMLInputTypeAttribute, "radio">;
    }
  | {
      type: "radio";
      // TODO: Explict typing for options type that gets propagated to Component
      radioOptions: Record<string, any>[];
      Component: React.ComponentType;
    }
);

export const fields: { [K in FieldId]: FieldConfig } = {
  email: {
    label: "Email",
    type: "email",
    options: {
      required: "An email address is required",
      pattern: {
        value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
        message:
          "An email address requires a local part, an @ and a domain - eg john.smith@example.org",
      },
    },
  },
  password: {
    label: "Password",
    type: "password",
    options: {
      required: "A password is required",
      minLength: { value: 12, message: "Atleast 12 characters are required" },
    },
  },
  name: {
    label: "Name",
    type: "text",
    options: { required: "Your name is required" },
  },
  orgName: {
    label: "Organisation Name",
    type: "text",
    options: { required: "An organisation name is required" },
  },
  orgSize: {
    // TODO: Select
    label: "Organisation Size",
    type: "text",
    options: {},
  },
  orgCat: {
    // TODO: Select
    label: "Organisation Category",
    type: "text",
    options: { required: "Please select a category" },
  },
  userRole: {
    // TODO: Select
    label: "User Role",
    type: "text",
    options: { required: true },
  },
  invitees: {
    // TODO: Text area with email "tags"
    label: "Invite team members",
    type: "text",
    options: { required: true },
  },
  pricingPlan: {
    label: "Pricing Plan",
    type: "radio",
    options: { required: "Please select a pricing plan" },
    radioOptions: [
      {
        value: "Plan 1",
        desc: "Details about plan 1",
        price: "$10",
      },
      {
        value: "Plan 2",
        desc: "Details about plan 2",
        price: "$20",
      },
      {
        value: "Plan 3",
        desc: "Details about plan 3",
        price: "$30",
      },
    ],
    Component: PricingPlan,
  },
  tnc: {
    label: "You agree to accept terms and conditions",
    type: "checkbox",
    options: { required: "You must accept the terms and conditions" },
  },
  mailingList: {
    label: "You would like to be included in the mailing list",
    type: "checkbox",
    options: {},
  },
};
