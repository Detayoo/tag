import Router from "next/router";
import { AppProps } from "next/app";

import { BigLoader } from "./Loader";
import React from "react";
import { useAuth } from "@/contexts/AuthContext";
export const AuthenticatedRoute = (
  Component: React.ComponentType<AppProps>
) => {
  // eslint-disable-next-line react/display-name
  return (props: AppProps) => {
    // eslint-disable-next-line react/display-name, react-hooks/rules-of-hooks
    const { loading, user } = useAuth();
    if (loading) {
      return <BigLoader message="Loading..." />;
    }

    if (user) {
      return <Component {...props} />;
    } else {
      Router.push("/login");
    }
  };
};
