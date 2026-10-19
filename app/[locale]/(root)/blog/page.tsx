import React from "react";
import { getTranslations } from "next-intl/server";

async function page() {
  const t = await getTranslations("Editorial");
  return (
    <>
      <div>
        <h1>{t("blog")}</h1>
      </div>
    </>
  );
}

export default page;
