'use client';
import NavigateNextIcon from '@mui/icons-material/NavigateNext';
import Breadcrumbs from '@mui/material/Breadcrumbs';
import Stack from '@mui/material/Stack';
import React from 'react';
import { NavStyledLink, NavStyledPage, NavStyledTypography } from './styles';

interface Props {
  countryName: string;
  items: {
    label: string;
    url: string;
  }[];
  breadcrumbColor?: string;
}

const NavPage: React.FC<Props> = ({ countryName, items, breadcrumbColor }) => {
  const breadcrumbs = [
    ...items.map(item => (
      <NavStyledLink underline="none" key={item.label} color="inherit" href={item.url}>
        {item.label}
      </NavStyledLink>
    )),
    <NavStyledTypography key="3" breadcrumbColor={breadcrumbColor}>
      {countryName}{' '}
    </NavStyledTypography>,
  ];

  return (
    <NavStyledPage>
      <Stack spacing={2}>
        <Breadcrumbs separator={<NavigateNextIcon fontSize="small" />} aria-label="breadcrumb">
          {breadcrumbs}
        </Breadcrumbs>
      </Stack>
    </NavStyledPage>
  );
};

export default NavPage;
