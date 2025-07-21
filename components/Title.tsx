import React from "react";
import Head from "next/head";

import { config } from "@/config";

type TitleType = {
  name: string;
  description?: string;
};

export const Title = ({ name, description }: TitleType) => (
  <Head>
    <title>{`${name} | Estate Pass`}</title>
    {/* <meta
      name="description"
      content={
        description ||
        "A payment platform that revolutionalizes payment and collection of money."
      }
    />
    <meta
      property="og:description"
      content={
        description ||
        "A payment platform that revolutionalizes payment and collection of money."
      }
    /> */}
    <meta property="og:url" content={config?.DOMAIN_URL} />
    <meta property="og:type" content="website" />
  </Head>
);
