/* eslint-disable @typescript-eslint/no-explicit-any */

import React, {
  useReducer,
  createContext,
  useContext,
  useMemo,
  useEffect,
  ReactNode,
} from "react";
// import Cookies from "js-cookie";

// import { encrypt, decrypt, hashedValue } from "@/utils/helpers";

import { decrypt, encrypt } from "@/utils";
import { LoginDetailsType } from "@/types/auth";

interface Children {
  children: any;
}

interface AuthContextType {
  loading: boolean;
  token: string | null;
  user: LoginDetailsType | null;
  getCredentials?: () => void;
  setToken?: (e: string) => void;
  setAuthUser?: (e: LoginDetailsType) => void;
  logout?: () => void;
}

const initialState: AuthContextType = {
  loading: true,
  token: null,
  user: null,
  logout: () => {},
  setAuthUser: () => {},
  setToken: () => {},
};

const AuthContext = createContext<AuthContextType>(initialState);

const reducer: any = (state: AuthContextType, action: any) => {
  if (typeof window === undefined) {
    return state;
  }

  const user = localStorage.getItem("USER") ?? "";
  const token = localStorage.getItem("TOKEN") ?? "";

  switch (action.type) {
    case "GET-CREDENTIALS":
      console.log("got credentials");
      return {
        ...state,
        token: decrypt(token),
        user: user ? JSON.parse(decrypt(user) ?? "") : user,
        loading: false,
      };
    case "SET-TOKEN":
      localStorage.setItem("TOKEN", encrypt(action.payload));
      break;
    case "SET-USER":
      localStorage.setItem("USER", encrypt(JSON.stringify(action.payload)));
      break;
    case "LOGOUT":
      localStorage.clear();
      break;
    default:
      return state;
  }
};

// const reducer = (state: AuthContextType, action: any) => {
//   const user: string = Cookies.get("USER") || "";
//   const token: string = Cookies.get("TOKEN") || "";
//   // const refreshToken: string = Cookies.get("REFRESH-TOKEN") || "";

//   switch (action.type) {
//     case "GET-CREDENTIALS":
//       return {
//         ...state,
//         token: decrypt(token, hashedValue),
//         // refreshToken: decrypt(refreshToken, hashedValue),
//         user: user ? JSON.parse(decrypt(user, hashedValue)) : user,
//         loading: false,
//       };
//     case "SET-TOKEN":
//       Cookies.set("TOKEN", encrypt(action.payload, hashedValue), {
//         expires: 1,
//         path: "/",
//       });
//       // break;
//       return state; // RETURN the current state
//     case "SET-REFRESH-TOKEN":
//       Cookies.set("REFRESH-TOKEN", encrypt(action.payload, hashedValue), {
//         expires: 1,
//         path: "/",
//       });
//       // break;
//       return state;
//     case "SET-USER":
//       Cookies.set(
//         "USER",
//         encrypt(JSON.stringify(action.payload), hashedValue),
//         { expires: 1, path: "/" }
//       );
//       // break;
//       return state;
//     case "LOGOUT":
//       Cookies.remove("TOKEN", { path: "/" });
//       // Cookies.remove("REFRESH-TOKEN", { path: "/" });
//       Cookies.remove("USER", { path: "/" });
//     // break;
//     default:
//       return state;
//   }
// };

// export const AuthProvider = ({ children }: Children): ReactNode => {
//   const [state, dispatch] = useReducer(reducer, initialState);

//   useEffect(() => {
//     dispatch({ type: "GET-CREDENTIALS" });
//   }, [state?.loading, state?.token]);

//   const contextValues = useMemo(() => {
//     return {
//       loading: state?.loading,
//       token: state?.token,
//       // refreshToken: state?.refreshToken,
//       user: state?.user,
//       getCredentials: () => dispatch({ type: "GET-CREDENTIALS" }),
//       setToken: (payload: string) => dispatch({ type: "SET-TOKEN", payload }),
//       // setRefreshToken: (payload: string) =>
//       //   dispatch({ type: "SET-REFRESH-TOKEN", payload }),
//       setAuthUser: (payload: LoginDetailsType) =>
//         dispatch({ type: "SET-USER", payload }),
//       logout: () => dispatch({ type: "LOGOUT" }),
//     };
//   }, [state]);

export const AuthProvider = ({ children }: Children) => {
  const [state, dispatch] = useReducer(reducer, initialState);

  useEffect((): void => {
    console.log("useEffect");
    dispatch({ type: "GET-CREDENTIALS" });
  }, [state?.loading]);

  const contextValues: AuthContextType = {
    loading: state?.loading,
    token: state?.token,
    user: state?.user,
    getCredentials: () => dispatch({ type: "GET-CREDENTIALS" }),
    setToken: (payload: string) => dispatch({ type: "SET-TOKEN", payload }),
    setAuthUser: (payload: LoginDetailsType) =>
      dispatch({ type: "SET-USER", payload }),

    logout: () => dispatch({ type: "LOGOUT" }),
  };

  return (
    <AuthContext.Provider value={contextValues}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
