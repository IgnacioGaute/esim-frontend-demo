"use client";

import { yupResolver } from "@hookform/resolvers/yup";
import { useState } from "react";
import { useForm, type SubmitHandler } from "react-hook-form";

import { FormResellerRequestSchema } from "~/schema/reseller-request.schema";
import {
  BusinessIntention,
  type RequestResellerFormValues,
} from "~/types/request-reseller";
import useCreateResellerRequest from "./useCreateResellerRequest";

const useHandleResellerRequest = () => {
  const [isSuccess, setIsSuccess] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const { createRequest } = useCreateResellerRequest();

  const form = useForm<RequestResellerFormValues>({
    resolver: yupResolver(FormResellerRequestSchema),
    defaultValues: {
      name: null,
      rut: null,
      address: "",
      city: "",
      country: "",
      commercialTour: null,
      ownerName: "",
      companyPosition: null,
      email: "",
      phone: "",
      socialMedia: null,
      requestType: null,
      businessIntention: null,
      salesScope: null,
      willInvestInAds: null,
    },
    mode: "onSubmit",
  });

  const submit: SubmitHandler<RequestResellerFormValues> = async (vals) => {
    try {
      setIsLoading(true);

      const cleanedSocialMedia =
        vals.socialMedia?.filter(
          (item) => item?.platform && item?.url && String(item.url).trim() !== ""
        ) ?? [];

      const requiresSalesFields =
        vals.businessIntention === BusinessIntention.SELL_TO_END_CUSTOMERS ||
        vals.businessIntention === BusinessIntention.BOTH;

      const payload = {
        name: vals.name ?? null,
        rut: vals.rut ?? null,
        address: vals.address ?? null,
        city: vals.city ?? null,
        country: vals.country ?? null,
        commercialTour: vals.commercialTour ?? null,
        ownerName: vals.ownerName.trim(),
        companyPosition: vals.companyPosition ?? null,
        email: vals.email.trim(),
        phone: vals.phone.trim(),
        requestType: vals.requestType,
        businessIntention: vals.businessIntention,
        salesScope: requiresSalesFields ? vals.salesScope : null,
        willInvestInAds: requiresSalesFields ? vals.willInvestInAds : null,
        ...(cleanedSocialMedia.length > 0 ? { socialMedia: cleanedSocialMedia } : {}),
      };

      await createRequest(payload as any);

      setIsSuccess(true);
      form.reset({
        name: "",
        rut: null,
        address: "",
        city: "",
        country: "",
        commercialTour: "",
        ownerName: "",
        companyPosition: "",
        email: "",
        phone: "",
        socialMedia: null,
        requestType: null,
        businessIntention: null,
        salesScope: null,
        willInvestInAds: null,
      });
    } finally {
      setIsLoading(false);
    }
  };

  return {
    form,
    submit,
    isLoading,
    isSuccess,
    resetSuccess: () => setIsSuccess(false),
  };
};

export default useHandleResellerRequest;