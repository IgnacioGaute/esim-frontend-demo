"use client";

import { resellerRequestEndpoint } from "~/consts/createResellerRequest";
import useAxios from "~/hooks/useAxios";
import { RequestReseller } from "~/types/request-reseller";

const useCreateResellerRequest = () => {
  const { requests } = useAxios();

  const createRequest = async (data: RequestReseller) =>
    await requests({
      url: resellerRequestEndpoint,
      method: "POST",
      data,
      headers: { "Content-Type": "application/json" },
    });

  return { createRequest };
};

export default useCreateResellerRequest;