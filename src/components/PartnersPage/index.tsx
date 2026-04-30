"use client"

import { Box, Stack, Typography } from "@mui/material"
import { useTranslations } from "next-intl"
import Layout from "~/components/Layout"

import ResellerRequestInline from "./components/ResellerRequestInline"
import { StyledContainer, StyledHeader, StyledInner } from "./styles"

const ACCENT_BLUE = "#0B74D1"
const TEXT_DARK = "#111827"

export default function PartnersPage() {
  const t = useTranslations("partners")

  return (
    <Layout>
      <StyledContainer>
        <StyledInner>
          <StyledHeader>
            <Stack gap={2.2}>
              <Typography
                sx={{
                  fontSize: { xs: "2.2rem", md: "3.5rem" },
                  lineHeight: 1,
                  fontWeight: 800,
                  color: ACCENT_BLUE,
                  letterSpacing: "-0.03em",
                }}
              >
                {t("page.title")}
              </Typography>

              <Typography
                sx={{
                  fontSize: { xs: "1.2rem", md: "1.5rem" },
                  lineHeight: 1.15,
                  fontWeight: 800,
                  color: TEXT_DARK,
                }}
              >
                {t("intro.heading")}
              </Typography>

              <Typography
                sx={{
                  fontSize: { xs: "1.2rem", md: "1.3rem" },
                  lineHeight: 1.15,
                  fontWeight: 800,
                  color: TEXT_DARK,
                }}
              >
                {t("intro.highlightPrefix")}{" "}
                <Box component="span" sx={{ textDecoration: "underline" }}>
                  {t("intro.highlightEmphasis")}
                </Box>
              </Typography>

              <Stack gap={2}>
                <Typography
                  sx={{
                    fontSize: { xs: "0.98rem", md: "1.0rem" },
                    lineHeight: 1.65,
                    color: TEXT_DARK,
                  }}
                >
                  {t("intro.description1")}
                </Typography>

                <Typography
                  sx={{
                    fontSize: { xs: "0.98rem", md: "1.0rem" },
                    lineHeight: 1.65,
                    color: TEXT_DARK,
                  }}
                >
                  {t("intro.description2")}
                </Typography>

                <Typography
                  sx={{
                    fontSize: { xs: "0.98rem", md: "1.0rem" },
                    lineHeight: 1.65,
                    color: TEXT_DARK,
                  }}
                >
                  {t("intro.description3")}
                </Typography>

                <Typography
                  sx={{
                    fontSize: { xs: "1rem", md: "1.1rem" },
                    lineHeight: 1.65,
                    fontWeight: 700,
                    color: TEXT_DARK,
                  }}
                >
                  {t("intro.description4Prefix")}{" "}
                  <Box component="span" sx={{ textDecoration: "underline" }}>
                    {t("intro.description4Emphasis")}
                  </Box>
                </Typography>
              </Stack>
            </Stack>
          </StyledHeader>

          <Box sx={{ mt: { xs: 4, md: 5 }, width: "100%" }}>
            <ResellerRequestInline />
          </Box>
        </StyledInner>
      </StyledContainer>
    </Layout>
  )
}