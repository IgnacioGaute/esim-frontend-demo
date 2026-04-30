import styled from "@emotion/styled"
import { Box, Stack } from "@mui/material"
import Text from "~/components/mui/Text"

const NAV_GRAY = "#6B7280"
const ACCENT_BLUE = "#0B74D1"

export const StyledContainer = styled(({ ...otherProps }) => <Box {...otherProps} />)`
  width: 100%;
  min-height: calc(100vh - 80px);
  display: flex;
  justify-content: center;
  padding: 50px 24px;
  font-family: Montserrat;

  @media (min-width: 1200px) {
    padding: 56px 40px;
  }

  @media (min-width: 1536px) {
    padding: 64px 56px;
  }
`

export const StyledInner = styled(({ ...otherProps }) => <Stack {...otherProps} />)`
  width: 100%;
  max-width: 1600px;
  gap: 22px;
`

export const StyledHeader = styled(({ ...otherProps }) => <Stack {...otherProps} />)`
  gap: 10px;
`

export const StyledTitle = styled(({ ...otherProps }) => (
  <Text {...otherProps} component="h1" />
))`
  font-family: Montserrat;
  font-weight: 900;
  font-size: 2.6rem;
  color: ${NAV_GRAY};
  line-height: 1.05;
  position: relative;
  width: fit-content;

  &::after {
    content: "";
    position: absolute;
    left: 0;
    bottom: -10px;
    width: 64px;
    height: 4px;
    background: ${ACCENT_BLUE};
    border-radius: 999px;
  }

  @media (max-width: 768px) {
    font-size: 1.9rem;

    &::after {
      width: 52px;
      bottom: -8px;
    }
  }
`

export const StyledSubtitle = styled(({ ...otherProps }) => <Text {...otherProps} />)`
  font-family: Montserrat;
  font-size: 1.08rem;
  color: ${NAV_GRAY};
  opacity: 0.95;
  max-width: 680px;

  @media (max-width: 768px) {
    font-size: 0.98rem;
  }
`