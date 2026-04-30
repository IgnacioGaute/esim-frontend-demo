"use client"

import AddIcon from "@mui/icons-material/Add"
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline"
import FacebookIcon from "@mui/icons-material/Facebook"
import InstagramIcon from "@mui/icons-material/Instagram"
import LanguageIcon from "@mui/icons-material/Language"
import LinkedInIcon from "@mui/icons-material/LinkedIn"
import OndemandVideoIcon from "@mui/icons-material/OndemandVideo"
import XIcon from "@mui/icons-material/X"
import {
  Autocomplete,
  Box,
  Button,
  Divider,
  FormControlLabel,
  Grid,
  IconButton,
  InputAdornment,
  ListItemIcon,
  ListItemText,
  MenuItem,
  Paper,
  Radio,
  RadioGroup,
  Stack,
  TextField,
  Typography,
} from "@mui/material"
import { Building2, CheckCircle2, Lightbulb, Share2, User } from "lucide-react"
import { useTranslations } from "next-intl"
import { Controller, useFieldArray } from "react-hook-form"

import countriesJson from "../../../../public/mocks/countries.json"
import {
  BusinessIntention,
  RequestType,
  SalesScope,
  type SocialLink,
  SocialPlatform,
} from "../../../types/request-reseller"
import useHandleResellerRequest from "../hooks/useHandleResellerRequest"
import { PhoneField } from "./PhoneField"

const NAV_GRAY = "#6B7280"
const ACCENT_BLUE = "#0B74D1"

type CountriesJson = {
  countries: Array<{ cca2: string; name: { common: string } }>
}

type CountryOpt = { code: string; label: string }

function countryToFlag(code: string) {
  return code
    .toUpperCase()
    .replace(/./g, (char) => String.fromCodePoint(127397 + char.charCodeAt(0)))
}

const typedCountries = countriesJson as unknown as CountriesJson

const countryOptions: CountryOpt[] = typedCountries.countries
  .map((c) => ({
    code: (c.cca2 || "").toUpperCase(),
    label: c.name?.common || "",
  }))
  .filter((c) => c.code && c.label)
  .sort((a, b) => a.label.localeCompare(b.label))

const isCompanyRequestType = (value: RequestType | null | undefined) =>
  value === RequestType.TECH_COMPANY ||
  value === RequestType.TRAVEL_AGENCY ||
  value === RequestType.OTHER

export default function ResellerRequestInline() {
  const t = useTranslations("partners")

  const requestTypeOptions = [
    { value: RequestType.OWN_USE, label: t("requestTypes.OWN_USE") },
    { value: RequestType.INFLUENCE, label: t("requestTypes.INFLUENCE") },
    { value: RequestType.TECH_COMPANY, label: t("requestTypes.TECH_COMPANY") },
    { value: RequestType.TRAVEL_AGENCY, label: t("requestTypes.TRAVEL_AGENCY") },
    { value: RequestType.OTHER, label: t("requestTypes.OTHER") },
  ]

  const businessIntentionOptions = [
    {
      value: BusinessIntention.SELL_TO_END_CUSTOMERS,
      label: t("businessIntentions.SELL_TO_END_CUSTOMERS"),
    },
    {
      value: BusinessIntention.RESELL_TO_AGENCIES,
      label: t("businessIntentions.RESELL_TO_AGENCIES"),
    },
    {
      value: BusinessIntention.BOTH,
      label: t("businessIntentions.BOTH"),
    },
  ]

  const salesScopeOptions = [
    { value: SalesScope.NATIONAL, label: t("salesScopes.NATIONAL") },
    { value: SalesScope.INTERNATIONAL, label: t("salesScopes.INTERNATIONAL") },
  ]

  const platformLabel: Record<SocialPlatform, string> = {
    [SocialPlatform.LINKEDIN]: "LinkedIn",
    [SocialPlatform.INSTAGRAM]: "Instagram",
    [SocialPlatform.FACEBOOK]: "Facebook",
    [SocialPlatform.X]: "X",
    [SocialPlatform.YOUTUBE]: "YouTube",
    [SocialPlatform.OTHER]: t("requestTypes.OTHER"),
  }

  const { form, submit, isLoading, isSuccess, resetSuccess } = useHandleResellerRequest()

  const {
    register,
    handleSubmit,
    control,
    watch,
    setValue,
    formState: { errors, touchedFields },
  } = form

  const businessIntention = watch("businessIntention")
  const requestType = watch("requestType")
  const countryValue = watch("country")

  const selectedCountryCode = countryOptions.find((c) => c.label === countryValue)?.code ?? ""

  const cityLabel = (() => {
    switch (selectedCountryCode) {
      case "AR":
      case "BO":
      case "CO":
      case "EC":
      case "PY":
      case "PE":
      case "UY":
      case "VE":
        return t("fields.city.labelProvince")
      case "CL":
        return t("fields.city.labelRegion")
      case "BR":
      case "MX":
        return t("fields.city.labelState")
      default:
        return t("fields.city.label")
    }
  })()

  const showSalesFields =
    businessIntention === BusinessIntention.SELL_TO_END_CUSTOMERS ||
    businessIntention === BusinessIntention.BOTH

  const showCompanyFields = isCompanyRequestType(requestType)

  const { fields: socialFields, append, remove } = useFieldArray({
    control,
    name: "socialMedia",
  })

  const fieldSx = {
    "& .MuiInputLabel-root": { color: NAV_GRAY },
    "& .MuiInputLabel-root.Mui-focused": { color: ACCENT_BLUE },
    "& .MuiOutlinedInput-root": {
      "& input": { color: NAV_GRAY },
      "& textarea": { color: NAV_GRAY },
      "& fieldset": { borderColor: "rgba(107,114,128,0.35)" },
      "&:hover fieldset": { borderColor: "rgba(11,116,209,0.55)" },
      "&.Mui-focused fieldset": { borderColor: ACCENT_BLUE, borderWidth: 2 },
    },
    "& .MuiFormHelperText-root": { color: NAV_GRAY },
    "& .MuiFormHelperText-root.Mui-error": { color: "#d32f2f" },
  } as const

  const socialTouched = (touchedFields as any)?.socialMedia ?? []
  const socialErrors = (errors as any)?.socialMedia ?? []

  function platformIcon(platform: SocialPlatform) {
    switch (platform) {
      case SocialPlatform.LINKEDIN:
        return <LinkedInIcon fontSize="small" />
      case SocialPlatform.INSTAGRAM:
        return <InstagramIcon fontSize="small" />
      case SocialPlatform.FACEBOOK:
        return <FacebookIcon fontSize="small" />
      case SocialPlatform.X:
        return <XIcon fontSize="small" />
      case SocialPlatform.YOUTUBE:
        return <OndemandVideoIcon fontSize="small" />
      default:
        return <LanguageIcon fontSize="small" />
    }
  }

  if (isSuccess) {
    return (
      <Paper
        elevation={0}
        sx={{
          width: "100%",
          maxWidth: 1120,
          mx: "auto",
          borderRadius: 4,
          border: "1px solid",
          borderColor: "divider",
          overflow: "hidden",
        }}
      >
        <Grid container sx={{ minHeight: { xs: "auto", md: 920 } }}>
          <Grid
            item
            xs={12}
            md={7}
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              p: { xs: 4, sm: 6, md: 8 },
              bgcolor: "#fff",
            }}
          >
            <Stack
              alignItems="center"
              justifyContent="center"
              gap={3}
              sx={{
                width: "100%",
                maxWidth: 520,
                textAlign: "center",
              }}
            >
              <Box
                sx={{
                  width: 88,
                  height: 88,
                  borderRadius: "999px",
                  display: "grid",
                  placeItems: "center",
                  bgcolor: "rgba(11,116,209,0.12)",
                  color: ACCENT_BLUE,
                }}
              >
                <CheckCircle2 size={38} />
              </Box>

              <Typography
                fontWeight={800}
                sx={{
                  color: NAV_GRAY,
                  lineHeight: 1.05,
                  fontSize: { xs: "2.25rem", sm: "3rem", md: "4.25rem" },
                  letterSpacing: "-0.03em",
                }}
              >
                {t("success.title")}
              </Typography>

              <Typography
                sx={{
                  color: NAV_GRAY,
                  lineHeight: 1.65,
                  fontSize: { xs: "1.05rem", md: "1.15rem" },
                  maxWidth: 460,
                }}
              >
                {t("success.description")}
              </Typography>

              <Button
                variant="contained"
                size="large"
                onClick={() => resetSuccess()}
                sx={{
                  mt: 1,
                  minWidth: 260,
                  px: 4,
                  py: 1.4,
                  borderRadius: 2.5,
                  textTransform: "none",
                  fontWeight: 700,
                  fontSize: "1.1rem",
                  bgcolor: ACCENT_BLUE,
                  boxShadow: "0 10px 24px rgba(11,116,209,0.22)",
                  "&:hover": { bgcolor: "#085FA8" },
                }}
              >
                {t("success.cta")}
              </Button>
            </Stack>
          </Grid>

          <Grid
            item
            xs={12}
            md={5}
            sx={{
              position: "relative",
              minHeight: { xs: 320, md: "auto" },
              bgcolor: "#EAF4FF",
            }}
          >
            <Box
              component="img"
              src="/images/travel-side.jpg"
              alt="Solicitud enviada"
              sx={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                display: "block",
              }}
            />
          </Grid>
        </Grid>
      </Paper>
    )
  }

  return (
    <Paper
      elevation={0}
      sx={{
        width: "100%",
        maxWidth: 1120,
        mx: "auto",
        borderRadius: 4,
        border: "1px solid",
        borderColor: "divider",
        overflow: "hidden",
      }}
    >
      <Box component="form" onSubmit={handleSubmit(submit)} noValidate>
        <Grid container>
          <Grid item xs={12} md={7}>
            <Stack gap={3} sx={{ p: { xs: 2.5, sm: 3.5, md: 4 } }}>
              <Stack gap={1.5}>
                <Stack direction="row" alignItems="center" gap={1.2}>
                  <Box sx={{ color: ACCENT_BLUE, display: "grid", placeItems: "center" }}>
                    <Lightbulb size={18} />
                  </Box>

                  <Typography fontWeight={800} sx={{ color: NAV_GRAY }}>
                    {t("sections.intentions")}
                  </Typography>

                  <Divider sx={{ flex: 1, borderColor: "rgba(107,114,128,0.25)" }} />
                </Stack>

                <Controller
                  name="businessIntention"
                  control={control}
                  render={({ field }) => (
                    <TextField
                      select
                      fullWidth
                      size="small"
                      label={t("fields.businessIntention.label")}
                      value={field.value ?? ""}
                      onChange={(e) => {
                        const nextValue = e.target.value as BusinessIntention
                        field.onChange(nextValue)

                        if (
                          nextValue !== BusinessIntention.SELL_TO_END_CUSTOMERS &&
                          nextValue !== BusinessIntention.BOTH
                        ) {
                          setValue("salesScope", null)
                          setValue("willInvestInAds", null)
                        }
                      }}
                      error={Boolean(errors.businessIntention?.message)}
                      helperText={
                        errors.businessIntention?.message
                          ? String(errors.businessIntention.message)
                          : " "
                      }
                      sx={fieldSx}
                    >
                      {businessIntentionOptions.map((option) => (
                        <MenuItem key={option.value} value={option.value}>
                          {option.label}
                        </MenuItem>
                      ))}
                    </TextField>
                  )}
                />

                                {showSalesFields && (
                  <>
                    <Controller
                      name="salesScope"
                      control={control}
                      render={({ field }) => (
                        <TextField
                          select
                          fullWidth
                          size="small"
                          label={t("fields.salesScope.label")}
                          value={field.value ?? ""}
                          onChange={field.onChange}
                          error={Boolean(errors.salesScope?.message)}
                          helperText={
                            errors.salesScope?.message ? String(errors.salesScope.message) : " "
                          }
                          sx={fieldSx}
                        >
                          {salesScopeOptions.map((option) => (
                            <MenuItem key={option.value} value={option.value}>
                              {option.label}
                            </MenuItem>
                          ))}
                        </TextField>
                      )}
                    />

                    <Controller
                      name="willInvestInAds"
                      control={control}
                      render={({ field }) => (
                        <Box>
                          <Typography
                            sx={{
                              color: NAV_GRAY,
                              fontSize: 14,
                              fontWeight: 600,
                              mb: 1,
                            }}
                          >
                            {t("fields.willInvestInAds.label")}
                          </Typography>

                          <RadioGroup
                            row
                            value={
                              field.value === null || field.value === undefined
                                ? ""
                                : String(field.value)
                            }
                            onChange={(e) => field.onChange(e.target.value === "true")}
                          >
                            <FormControlLabel
                              value="true"
                              control={<Radio />}
                              label={t("common.yes")}
                              sx={{ color: NAV_GRAY }}
                            />
                            <FormControlLabel
                              value="false"
                              control={<Radio />}
                              label={t("common.no")}
                              sx={{ color: NAV_GRAY }}
                            />
                          </RadioGroup>

                          <Typography
                            variant="caption"
                            sx={{
                              display: "block",
                              mt: 0.5,
                              minHeight: 20,
                              color: errors.willInvestInAds?.message ? "#d32f2f" : NAV_GRAY,
                            }}
                          >
                            {errors.willInvestInAds?.message
                              ? String(errors.willInvestInAds.message)
                              : " "}
                          </Typography>
                        </Box>
                      )}
                    />
                  </>
                )}

                <Controller
                  name="requestType"
                  control={control}
                  render={({ field }) => (
                    <TextField
                      select
                      fullWidth
                      size="small"
                      label={t("fields.requestType.label")}
                      value={field.value ?? ""}
                      onChange={(e) => {
                        const nextValue = e.target.value as RequestType
                        field.onChange(nextValue)

                        if (!isCompanyRequestType(nextValue)) {
                          setValue("name", null)
                          setValue("rut", null)
                          setValue("commercialTour", null)
                          setValue("companyPosition", null)
                        }
                      }}
                      error={Boolean(errors.requestType?.message)}
                      helperText={
                        errors.requestType?.message ? String(errors.requestType.message) : " "
                      }
                      sx={fieldSx}
                    >
                      {requestTypeOptions.map((option) => (
                        <MenuItem key={option.value} value={option.value}>
                          {option.label}
                        </MenuItem>
                      ))}
                    </TextField>
                  )}
                />


              </Stack>

              {showCompanyFields && (
                <Stack gap={1.5}>
                  <Stack direction="row" alignItems="center" gap={1.2}>
                    <Box sx={{ color: ACCENT_BLUE, display: "grid", placeItems: "center" }}>
                      <Building2 size={18} />
                    </Box>

                    <Typography fontWeight={800} sx={{ color: NAV_GRAY }}>
                      {t("sections.company")}
                    </Typography>

                    <Divider sx={{ flex: 1, borderColor: "rgba(107,114,128,0.25)" }} />
                  </Stack>

                  <Stack direction={{ xs: "column", sm: "row" }} gap={2}>
                    <TextField
                      label={t("fields.companyName.label")}
                      placeholder={t("fields.companyName.placeholder")}
                      fullWidth
                      size="small"
                      value={watch("name") ?? ""}
                      error={Boolean(errors.name?.message)}
                      helperText={errors.name?.message ? String(errors.name.message) : " "}
                      sx={fieldSx}
                      {...register("name")}
                    />

                    <TextField
                      label={t("fields.taxId.label")}
                      placeholder={t("fields.taxId.placeholder")}
                      fullWidth
                      size="small"
                      error={Boolean(errors.rut?.message)}
                      helperText={errors.rut?.message ? String(errors.rut.message) : " "}
                      inputProps={{ inputMode: "numeric" }}
                      sx={fieldSx}
                      {...register("rut", {
                        setValueAs: (value) => {
                          if (value === "" || value === null || value === undefined) return null
                          const parsed = Number(String(value).replace(/\D/g, ""))
                          return Number.isNaN(parsed) ? null : parsed
                        },
                      })}
                    />
                  </Stack>

                  <Stack direction={{ xs: "column", sm: "row" }} gap={2}>
                    <TextField
                      label={t("fields.position.label")}
                      placeholder={t("fields.position.placeholder")}
                      fullWidth
                      size="small"
                      value={watch("companyPosition") ?? ""}
                      error={Boolean(errors.companyPosition?.message)}
                      helperText={
                        errors.companyPosition?.message
                          ? String(errors.companyPosition.message)
                          : " "
                      }
                      sx={fieldSx}
                      {...register("companyPosition")}
                    />

                    <TextField
                      label={t("fields.commercialTour.label")}
                      placeholder={t("fields.commercialTour.placeholder")}
                      fullWidth
                      size="small"
                      value={watch("commercialTour") ?? ""}
                      error={Boolean(errors.commercialTour?.message)}
                      helperText={
                        errors.commercialTour?.message
                          ? String(errors.commercialTour.message)
                          : " "
                      }
                      sx={fieldSx}
                      {...register("commercialTour")}
                    />
                  </Stack>
                </Stack>
              )}

              <Stack gap={1.5}>
                <Stack direction="row" alignItems="center" gap={1.2}>
                  <Box sx={{ color: ACCENT_BLUE, display: "grid", placeItems: "center" }}>
                    <User size={18} />
                  </Box>

                  <Typography fontWeight={800} sx={{ color: NAV_GRAY }}>
                    {t("sections.contact")}
                  </Typography>

                  <Divider sx={{ flex: 1, borderColor: "rgba(107,114,128,0.25)" }} />
                </Stack>

                <Stack direction={{ xs: "column", sm: "row" }} gap={2}>
                  <TextField
                    label={t("fields.fullName.label")}
                    placeholder={t("fields.fullName.placeholder")}
                    fullWidth
                    size="small"
                    error={Boolean(errors.ownerName?.message)}
                    helperText={errors.ownerName?.message ? String(errors.ownerName.message) : " "}
                    sx={fieldSx}
                    {...register("ownerName")}
                  />

                  <TextField
                    label={t("fields.email.label")}
                    placeholder={t("fields.email.placeholder")}
                    type="email"
                    fullWidth
                    size="small"
                    error={Boolean(errors.email?.message)}
                    helperText={errors.email?.message ? String(errors.email.message) : " "}
                    sx={fieldSx}
                    {...register("email")}
                  />
                </Stack>

                <Controller
                  name="phone"
                  control={control}
                  render={({ field, fieldState }) => (
                    <PhoneField
                      label={t("fields.phone.label")}
                      value={field.value || null}
                      onChange={field.onChange}
                      onBlur={field.onBlur}
                      defaultCountryIso2="AR"
                      disabled={isLoading}
                      error={Boolean(fieldState.error)}
                      helperText={fieldState.error?.message || " "}
                      sx={{ width: "100%" }}
                    />
                  )}
                />

                <Stack direction={{ xs: "column", sm: "row" }} gap={2}>
                  <Controller
                    name="country"
                    control={control}
                    render={({ field }) => {
                      const valueObj =
                        countryOptions.find((c) => c.label === (field.value ?? "")) || null

                      return (
                        <Autocomplete
                          disablePortal
                          options={countryOptions}
                          autoHighlight
                          value={valueObj}
                          onChange={(_, opt) => field.onChange(opt?.label ?? null)}
                          getOptionLabel={(opt) => opt.label}
                          isOptionEqualToValue={(a, b) => a.code === b.code}
                          fullWidth
                          slotProps={{
                            popper: { sx: { zIndex: 4000 } },
                          }}
                          renderOption={(props, option) => (
                            <Box
                              component="li"
                              {...props}
                              sx={{ display: "flex", alignItems: "center", gap: 1 }}
                            >
                              <span style={{ fontSize: 18 }}>{countryToFlag(option.code)}</span>
                              <span>{option.label}</span>
                            </Box>
                          )}
                          renderInput={(params) => (
                            <TextField
                              {...params}
                              label={t("fields.country.label")}
                              placeholder={t("fields.country.placeholder")}
                              fullWidth
                              size="small"
                              error={Boolean(errors.country?.message)}
                              helperText={
                                errors.country?.message ? String(errors.country.message) : " "
                              }
                              InputLabelProps={{ shrink: true }}
                              sx={{
                                ...fieldSx,
                                "& .MuiInputLabel-shrink": {
                                  transform: "translate(14px, -9px) scale(0.75)",
                                },
                                "& .MuiOutlinedInput-root": {
                                  ...((fieldSx as any)["& .MuiOutlinedInput-root"] || {}),
                                  minHeight: 40,
                                },
                              }}
                            />
                          )}
                        />
                      )
                    }}
                  />

                  <TextField
                    label={cityLabel}
                    placeholder={cityLabel}
                    fullWidth
                    size="small"
                    value={watch("city") ?? ""}
                    error={Boolean(errors.city?.message)}
                    helperText={errors.city?.message ? String(errors.city.message) : " "}
                    sx={fieldSx}
                    {...register("city")}
                  />
                </Stack>

                <TextField
                  label={t("fields.address.label")}
                  placeholder={t("fields.address.placeholder")}
                  fullWidth
                  size="small"
                  value={watch("address") ?? ""}
                  error={Boolean(errors.address?.message)}
                  helperText={errors.address?.message ? String(errors.address.message) : " "}
                  sx={fieldSx}
                  {...register("address")}
                />
              </Stack>

              <Stack gap={1.5}>
                <Stack direction="row" alignItems="center" gap={1.2}>
                  <Box sx={{ color: ACCENT_BLUE, display: "grid", placeItems: "center" }}>
                    <Share2 size={18} />
                  </Box>

                  <Typography fontWeight={800} sx={{ color: NAV_GRAY }}>
                    {t("sections.socialMedia")}
                  </Typography>

                  <Divider sx={{ flex: 1, borderColor: "rgba(107,114,128,0.25)" }} />
                </Stack>

                <Box display="flex" flexDirection="column" gap={1.25}>
                  {socialFields.map((field, i) => (
                    <Paper key={field.id} variant="outlined" sx={{ p: 1.5, borderRadius: 2 }}>
                      <Grid container spacing={1.25}>
                        <Grid item xs={12} md={5}>
                          <Controller
                            name={`socialMedia.${i}.platform`}
                            control={control}
                            render={({ field: platformField }) => (
                              <TextField
                                select
                                label={t("fields.socialPlatform.label")}
                                value={platformField.value ?? SocialPlatform.OTHER}
                                onChange={platformField.onChange}
                                size="small"
                                fullWidth
                                InputLabelProps={{ shrink: true }}
                                error={Boolean(
                                  socialTouched?.[i]?.platform && socialErrors?.[i]?.platform
                                )}
                                helperText={
                                  socialTouched?.[i]?.platform ? socialErrors?.[i]?.platform : ""
                                }
                                sx={fieldSx}
                                SelectProps={{
                                  renderValue: (val) => (
                                    <Box display="flex" alignItems="center" gap={1}>
                                      {platformIcon(val as SocialPlatform)}
                                      <Typography fontWeight={600}>
                                        {platformLabel[val as SocialPlatform] ?? String(val)}
                                      </Typography>
                                    </Box>
                                  ),
                                }}
                              >
                                {(
                                  [
                                    SocialPlatform.LINKEDIN,
                                    SocialPlatform.INSTAGRAM,
                                    SocialPlatform.FACEBOOK,
                                    SocialPlatform.X,
                                    SocialPlatform.YOUTUBE,
                                    SocialPlatform.OTHER,
                                  ] as SocialPlatform[]
                                ).map((platform) => (
                                  <MenuItem key={platform} value={platform}>
                                    <ListItemIcon sx={{ minWidth: 34 }}>
                                      {platformIcon(platform)}
                                    </ListItemIcon>
                                    <ListItemText primary={platformLabel[platform]} />
                                  </MenuItem>
                                ))}
                              </TextField>
                            )}
                          />
                        </Grid>

                        <Grid item xs={12} md={7}>
                          <Controller
                            name={`socialMedia.${i}.url`}
                            control={control}
                            render={({ field: urlField }) => (
                              <TextField
                                label={t("fields.socialUrl.label")}
                                value={urlField.value ?? ""}
                                onChange={urlField.onChange}
                                size="small"
                                fullWidth
                                InputLabelProps={{ shrink: true }}
                                error={Boolean(socialTouched?.[i]?.url && socialErrors?.[i]?.url)}
                                helperText={socialTouched?.[i]?.url ? socialErrors?.[i]?.url : ""}
                                placeholder={t("fields.socialUrl.placeholder")}
                                sx={fieldSx}
                                InputProps={{
                                  startAdornment: (
                                    <InputAdornment position="start">
                                      {platformIcon(
                                        ((form.getValues(
                                          `socialMedia.${i}.platform`
                                        ) as SocialPlatform) ??
                                          SocialPlatform.OTHER) as SocialPlatform
                                      )}
                                    </InputAdornment>
                                  ),
                                  endAdornment: (
                                    <InputAdornment position="end">
                                      <IconButton
                                        size="small"
                                        onClick={() => remove(i)}
                                        aria-label="Eliminar red social"
                                      >
                                        <DeleteOutlineIcon fontSize="small" />
                                      </IconButton>
                                    </InputAdornment>
                                  ),
                                }}
                              />
                            )}
                          />
                        </Grid>
                      </Grid>
                    </Paper>
                  ))}

                  <Button
                    variant="text"
                    size="small"
                    startIcon={<AddIcon />}
                    onClick={() =>
                      append({
                        platform: SocialPlatform.OTHER,
                        url: "",
                      } as SocialLink)
                    }
                    sx={{ alignSelf: "flex-start", textTransform: "none" }}
                  >
                    {t("actions.addSocialMedia")}
                  </Button>
                </Box>
              </Stack>
            </Stack>
          </Grid>

          <Grid
            item
            xs={12}
            md={5}
            sx={{
              display: { xs: "none", md: "block" },
              minHeight: "100%",
              bgcolor: "#EAF4FF",
            }}
          >
            <Box
              component="img"
              src="/images/travel-side.jpg"
              alt="Partners"
              sx={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                display: "block",
              }}
            />
          </Grid>
        </Grid>

        <Divider sx={{ borderColor: "rgba(107,114,128,0.25)" }} />

        <Stack
          direction="row"
          justifyContent="flex-end"
          gap={2}
          sx={{
            p: { xs: 2, sm: 2.5 },
            bgcolor: "rgba(107,114,128,0.05)",
          }}
        >
          <Button
            type="submit"
            variant="contained"
            disabled={isLoading}
            sx={{
              borderRadius: 2,
              textTransform: "none",
              fontWeight: 700,
              bgcolor: ACCENT_BLUE,
              "&:hover": { bgcolor: "#085FA8" },
            }}
          >
            {isLoading ? t("actions.sending") : t("actions.submit")}
          </Button>
        </Stack>
      </Box>
    </Paper>
  )
}