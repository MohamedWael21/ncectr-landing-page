import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";

import { schemaTypes } from "@/sanity/schemas";

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "758x027x";
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";

export default defineConfig({
  name: "default",
  title: "NECTR Studio",

  projectId,
  dataset,

  basePath: "/studio",

  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title("محتوى الموقع")
          .items([
            S.listItem()
              .title("القائمة الرئيسية (Navigation)")
              .child(
                S.document()
                  .schemaType("navigation")
                  .documentId("navigation")
              ),
            S.listItem()
              .title("القسم الرئيسي (Hero Section)")
              .child(
                S.document()
                  .schemaType("hero")
                  .documentId("hero")
              ),
            S.listItem()
              .title("عن المركز (About Section)")
              .child(
                S.document()
                  .schemaType("about")
                  .documentId("about")
              ),
            S.listItem()
              .title("خدمات المركز (Services Section)")
              .child(
                S.document()
                  .schemaType("services")
                  .documentId("services")
              ),
            S.listItem()
              .title("التدريب والتعليم (Training Section)")
              .child(
                S.document()
                  .schemaType("training")
                  .documentId("training")
              ),
            S.listItem()
              .title("تواصل معنا (Contact Section)")
              .child(
                S.document()
                  .schemaType("contact")
                  .documentId("contact")
              ),
          ]),
    }),
  ],

  schema: {
    types: schemaTypes,
  },
});
