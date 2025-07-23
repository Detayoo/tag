export * from "./api";
export * from "./queries";

import { authenticatedApi, baseApi } from "./api";
// Uncomment the next line if you want automatic toast notifications here
// import { toast } from "sonner";

// export * from "./api";
// export * from "./queries";

// export const getData = async <T = any>(
//   endpoint: string,
//   params?: Record<string, any>,
//   authenticated: boolean = true
// ): Promise<T> => {
//   try {
//     if (authenticated) {
//       const { data } = await authenticatedApi().get<T>(endpoint, { params });
//       return data;
//     } else {
//       const { data } = await baseApi.post<T>(endpoint, { params });
//       return data;
//     }
//   } catch (error: any) {
//     const message =
//       error?.response?.data?.message ||
//       error?.message ||
//       "Something went wrong";
//     // Optionally show toast here
//     // toast.error(message);

//     // Propagate the error so TanStack Query can handle it in onError callbacks
//     // throw new Error(message);
//     return null as T;
//   }
// };

export const getData = async <T = any>(
  endpoint: string,
  params?: Record<string, any> | null, // This is correctly defined for GET params
  authenticated: boolean = true
): Promise<T> => {
  try {
    if (authenticated) {
      // Correct for GET requests with params
      const { data } = await authenticatedApi().get<T>(endpoint, { params });
      return data;
    } else {
      // IMPORTANT: For unauthenticated GET requests, use .get with params,
      // not .post with params in the body. Assuming unauthenticated requests
      // for merchants would also be GET.
      const { data } = await baseApi.get<T>(endpoint, { params }); // Changed from .post to .get
      return data;
    }
  } catch (error: any) {
    const message =
      error?.response?.data?.message ||
      error?.message ||
      "Something went wrong";
    // Optionally show toast here
    // toast.error(message);

    // Propagate the error so TanStack Query can handle it in onError callbacks
    throw new Error(message); // It's often better to throw the error for TanStack Query to catch
    // return null as T; // Returning null might hide errors from TanStack Query's error handling
  }
};

// export const postData = async <T = any>(
//   endpoint: string,
//   payload?: Record<string, any> | null,
//   authenticated: boolean = true
// ): Promise<T> => {
//   try {
//     if (authenticated) {
//       if (payload) {
//         const { data } = await authenticatedApi().post<T>(endpoint, payload);
//         return data;
//       } else {
//         const { data } = await authenticatedApi().post<T>(endpoint);
//         return data;
//       }
//     } else {
//       if (payload) {
//         const { data } = await baseApi.post<T>(endpoint, payload);
//         return data;
//       } else {
//         const { data } = await baseApi.post<T>(endpoint);
//         return data;
//       }
//     }
//   } catch (error: any) {
//     const message =
//       error?.response?.data?.message ||
//       error?.message ||
//       "Something went wrong";

//     throw new Error(message);
//   }
// };

export const postData = async <T = any>(
  endpoint: string,
  payload?: Record<string, any> | FormData | null,
  authenticated: boolean = true,
  isFormData: boolean = false
): Promise<T> => {
  try {
    const apiClient = authenticated ? authenticatedApi() : baseApi;
    if (payload) {
      const config = isFormData
        ? { headers: { "Content-Type": "multipart/form-data" } }
        : {};
      const { data } = await apiClient.post<T>(endpoint, payload, config);
      return data;
    } else {
      const { data } = await apiClient.post<T>(endpoint);
      return data;
    }
  } catch (error: any) {
    const message =
      error?.response?.data?.message ||
      error?.message ||
      "Something went wrong";

    throw new Error(message);
  }
};

export const patchData = async <T = any>(
  endpoint: string,
  payload?: Record<string, any> | null
): Promise<T> => {
  try {
    const { data } = await authenticatedApi().patch<T>(endpoint, payload);
    return data;
  } catch (error: any) {
    const message =
      error?.response?.data?.message ||
      error?.message ||
      "Something went wrong";
    throw new Error(message);
  }
};

export const deleteData = async <T = any>(
  endpoint: string,
  payload?: Record<string, any> | null, // <-- Make sure payload is here
  authenticated: boolean = true
): Promise<T> => {
  try {
    if (authenticated) {
      // Axios .delete() can take a config object as the second argument,
      // where the request body goes under the 'data' key.
      const { data } = await authenticatedApi().delete<T>(endpoint, {
        data: payload,
      });
      return data;
    } else {
      const { data } = await baseApi.delete<T>(endpoint, { data: payload });
      return data;
    }
  } catch (error: any) {
    const message =
      error?.response?.data?.message ||
      error?.message ||
      "Something went wrong";
    throw new Error(message);
  }
};
