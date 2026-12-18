import type { CollectionConfig } from "payload";

export const Projects: CollectionConfig = {
  slug: "projects",
  admin: {
    useAsTitle: "title",
    defaultColumns: ["title", "category", "location", "updatedAt"],
  },
  access: {
    read: () => true,
  },
  fields: [
    {
      name: "title",
      type: "text",
      required: true,
    },
    {
      name: "slug",
      type: "text",
      required: true,
      unique: true,
      admin: {
        position: "sidebar",
      },
    },
    {
      name: "category",
      type: "select",
      required: true,
      options: [
        { label: "Solar", value: "Solar" },
        { label: "Electrical", value: "Electrical" },
        { label: "Piping", value: "Piping" },
        { label: "Electrical & Piping", value: "Electrical & Piping" },
        { label: "Solar & Electrical", value: "Solar & Electrical" },
      ],
    },
    {
      name: "client",
      type: "text",
      required: true,
    },
    {
      name: "country",
      type: "text",
      defaultValue: "Nigeria",
    },
    {
      name: "location",
      type: "text",
      required: true,
    },
    {
      name: "address",
      type: "text",
    },
    {
      name: "startDate",
      type: "text",
      admin: { description: "e.g. May 2021" },
    },
    {
      name: "completionDate",
      type: "text",
      admin: { description: "e.g. Ongoing or Dec 2023" },
    },
    {
      name: "spaceUsage",
      type: "text",
    },
    {
      name: "summary",
      type: "text",
      required: true,
      admin: { description: "Short project summary line" },
    },
    {
      name: "description",
      type: "textarea",
      required: true,
    },
    {
      name: "servicesProvided",
      type: "textarea",
      required: true,
    },
    {
      name: "coverImage",
      type: "upload",
      relationTo: "media",
    },
    {
      name: "gallery",
      type: "array",
      labels: { singular: "Image", plural: "Gallery images" },
      fields: [
        {
          name: "image",
          type: "upload",
          relationTo: "media",
          required: true,
        },
      ],
    },
    {
      name: "published",
      type: "checkbox",
      defaultValue: true,
      admin: { position: "sidebar" },
    },
  ],
};
