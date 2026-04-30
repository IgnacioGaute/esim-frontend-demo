import * as Yup from "yup";
import {
  BusinessIntention,
  RequestType,
  SalesScope,
  SocialPlatform,
  type RequestResellerFormValues,
} from "~/types/request-reseller";

const emptyToNull = (_v: unknown, ov: unknown) => (ov === "" ? null : ov);

const isCompanyRequestType = (value: RequestType | null | undefined) =>
  value === RequestType.TECH_COMPANY ||
  value === RequestType.TRAVEL_AGENCY ||
  value === RequestType.OTHER;

const SocialLinkSchema = Yup.object({
  platform: Yup.mixed<SocialPlatform>()
    .oneOf(Object.values(SocialPlatform) as SocialPlatform[], "Plataforma inválida")
    .required("La plataforma es obligatoria"),
  url: Yup.string()
    .url("Debe ser una URL válida")
    .required("La URL es obligatoria"),
});

export const FormResellerRequestSchema: Yup.ObjectSchema<RequestResellerFormValues> =
  Yup.object({
    name: Yup.string()
      .transform(emptyToNull)
      .nullable()
      .when("requestType", {
        is: (value: RequestType | null) => isCompanyRequestType(value),
        then: (schema) => schema.required("Este campo es obligatorio"),
        otherwise: (schema) => schema.nullable(),
      })
      .defined(),

    rut: Yup.number()
      .transform(emptyToNull)
      .typeError("El numero de identificaion debe ser un número")
      .integer("El numero de identificaion debe ser un número entero")
      .nullable()
      .when("requestType", {
        is: (value: RequestType | null) => isCompanyRequestType(value),
        then: (schema) => schema.required("Este campo es obligatorio"),
        otherwise: (schema) => schema.nullable(),
      })
      .defined(),

    // AHORA SIEMPRE obligatorios porque están en contacto
    address: Yup.string()
      .transform(emptyToNull)
      .nullable()
      .required("Este campo es obligatorio")
      .defined(),

    city: Yup.string()
      .transform(emptyToNull)
      .nullable()
      .required("Este campo es obligatorio")
      .defined(),

    country: Yup.string()
      .transform(emptyToNull)
      .nullable()
      .required("Este campo es obligatorio")
      .defined(),

    commercialTour: Yup.string()
      .transform(emptyToNull)
      .nullable()
      .when("requestType", {
        is: (value: RequestType | null) => isCompanyRequestType(value),
        then: (schema) => schema.required("Este campo es obligatorio"),
        otherwise: (schema) => schema.nullable(),
      })
      .defined(),

    ownerName: Yup.string().required("Este campo es obligatorio").defined(),

    companyPosition: Yup.string()
      .transform(emptyToNull)
      .nullable()
      .when("requestType", {
        is: (value: RequestType | null) => isCompanyRequestType(value),
        then: (schema) => schema.required("Este campo es obligatorio"),
        otherwise: (schema) => schema.nullable(),
      })
      .defined(),

    email: Yup.string()
      .email("Email inválido")
      .required("Este campo es obligatorio")
      .defined(),

    phone: Yup.string().required("Este campo es obligatorio").defined(),

    requestType: Yup.mixed<RequestType>()
      .oneOf(Object.values(RequestType) as RequestType[], "Tipo de solicitud inválido")
      .nullable()
      .required("Este campo es obligatorio")
      .defined(),

    businessIntention: Yup.mixed<BusinessIntention>()
      .oneOf(
        Object.values(BusinessIntention) as BusinessIntention[],
        "Intención comercial inválida"
      )
      .nullable()
      .required("Este campo es obligatorio")
      .defined(),

    salesScope: Yup.mixed<SalesScope>()
      .transform(emptyToNull)
      .nullable()
      .when("businessIntention", {
        is: (value: BusinessIntention | null) =>
          value === BusinessIntention.SELL_TO_END_CUSTOMERS ||
          value === BusinessIntention.BOTH,
        then: (schema) =>
          schema
            .oneOf(Object.values(SalesScope) as SalesScope[], "Alcance de venta inválido")
            .required("Este campo es obligatorio"),
        otherwise: (schema) => schema.nullable(),
      })
      .defined(),

    willInvestInAds: Yup.boolean()
      .nullable()
      .when("businessIntention", {
        is: (value: BusinessIntention | null) =>
          value === BusinessIntention.SELL_TO_END_CUSTOMERS ||
          value === BusinessIntention.BOTH,
        then: (schema) => schema.required("Este campo es obligatorio"),
        otherwise: (schema) => schema.nullable(),
      })
      .defined(),

    socialMedia: Yup.array()
      .of(SocialLinkSchema)
      .transform((value, originalValue) => {
        if (!originalValue || (Array.isArray(originalValue) && originalValue.length === 0)) {
          return null;
        }

        const cleaned = (originalValue as any[]).filter(
          (item) => item?.platform && String(item?.url ?? "").trim() !== ""
        );

        return cleaned.length > 0 ? cleaned : null;
      })
      .nullable()
      .defined(),
  });