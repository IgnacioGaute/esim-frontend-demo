'use client';
import {
  Mail as EmailIcon,
  Home as HomeIcon,
  AccountBoxRounded as UserIcon,
} from '@mui/icons-material';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import { IconButton, Box as MuiBox, Stack, Tooltip } from '@mui/material';
import { useSession } from 'next-auth/react';
import { useLocale } from 'next-intl';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import React from 'react';

import AuthMenuButton from '../AuthMenuButton';
import BurgerMenu from '../BurgerMenu';
import { Box } from '../mui';
import SelectLanguageButton from '../SelectLanguageButton';
import { ShoppingCartButton } from '../shoppingCart';
import {
  NavIconStyled,
  NavStyled,
  NavStyledImage,
  NavStyledLi,
  NavStyledUl,
  StyledCartBurgerMenuContainer,
  StyledNavContainer,
  StyledNavLink,
} from './styles';

interface NavBarProps {
  navItems: NavItems;
  translate?: any;
}

interface NavItem {
  label: string;
  href: string;
  onClick?: () => void;
}

export interface NavItems {
  login?: { label: string; href: string };
  contact?: { href: string };
  logoUrl?: string;
  isReseller: boolean;
  items: NavItem[];
  switchLanguage: boolean;
  itemHoverColor?: string;
}

const NavBar: React.FC<NavBarProps> = ({ navItems, translate }) => {
  const { data: session } = useSession();
  const pathName = usePathname();
  const locale = useLocale();

  const LOCALES = ['en', 'es', 'br'] as const;
  const anyLocaleRe = new RegExp(`^(?:/(?:${LOCALES.join('|')}))+(?=/|$)`, 'i');

  const withLocale = (href: string) => {
    if (!href) return `/${locale}`;
    if (/^https?:\/\//i.test(href) || href.startsWith('/reseller')) return href;

    let h = href.startsWith('/') ? href : `/${href}`;
    h = h.replace(anyLocaleRe, '');

    if (h === '/' || h === '') return `/${locale}`;
    return `/${locale}${h}`;
  };

  return (
    <StyledNavContainer>
      <Box
        direction="row"
        margin="auto"
        width="100%"
        justifyContent="space-between"
        maxWidth="1440px"
      >
        <Stack direction="row" gap="20px" alignItems="center">
          <Link href={translate ? `/${locale}` : '/reseller'}>
            <NavStyledImage
              src={navItems.logoUrl ? navItems.logoUrl : '/images/airtime-connect-logo.png'}
              alt="Logo"
            />
          </Link>

          <NavStyled>
            <NavStyledUl className="nav-menu">
              {navItems.items.map((item, index) => {
                const target = withLocale(item.href);
                const isActive =
                  pathName === target || (item.href !== '/' && pathName?.startsWith(target));

                return (
                  <NavStyledLi className="nav-item" key={index}>
                    <StyledNavLink
                      href={target}
                      className="plans"
                      onClick={item.onClick}
                      $itemHoverColor={navItems.itemHoverColor}
                      $active={isActive}
                    >
                      {item.label}
                    </StyledNavLink>
                  </NavStyledLi>
                );
              })}
            </NavStyledUl>
          </NavStyled>
        </Stack>

        <StyledCartBurgerMenuContainer>
          <MuiBox
            sx={{
              display: { xs: 'flex', md: 'none' },
              alignItems: 'center',
              justifyContent: 'space-between',
              width: 120, 
              marginLeft: 15
            }}
          >
            <MuiBox sx={{ display: 'flex', alignItems: 'center' }}>
              <ShoppingCartButton translate={translate} />
            </MuiBox>

            <Link href={withLocale('/help')}>
              <Tooltip title={translate ? translate('navbar.iconFaq') : 'FAQs'}>
                <IconButton
                  size="small"
                  sx={{ p: 0.5 }}
                  aria-label={translate ? translate('navbar.iconFaq') : 'FAQs'}
                >
                  <InfoOutlinedIcon sx={{ width: 22, height: 22 }} />
                </IconButton>
              </Tooltip>
            </Link>

            <MuiBox sx={{ display: 'flex', alignItems: 'center' }}>
              <BurgerMenu translate={translate} />
            </MuiBox>
          </MuiBox>

          <Stack
            direction="row"
            alignItems="center"
            sx={{
              display: { xs: 'none', md: 'flex' },
              gap: 1,
            }}
          >
            <NavIconStyled>
              <Link href={translate ? `/${locale}` : '/reseller'}>
                <Tooltip title={translate ? translate('navbar.iconHome') : 'Home'}>
                  <IconButton>
                    <HomeIcon sx={{ width: '30px', height: '30px' }} />
                  </IconButton>
                </Tooltip>
              </Link>
            </NavIconStyled>

            {!navItems.isReseller && navItems.switchLanguage && <SelectLanguageButton />}

            {translate && (
              <NavIconStyled>
                <Link href="https://wa.me/56936042388" target="_blank">
                  <Tooltip title={translate('navbar.iconWhatsapp')}>
                    <IconButton>
                      <WhatsAppIcon sx={{ width: '30px', height: '30px' }} />
                    </IconButton>
                  </Tooltip>
                </Link>
              </NavIconStyled>
            )}

            {navItems?.contact && (
              <NavIconStyled>
                <Link href={withLocale(navItems.contact.href)}>
                  <Tooltip title={translate ? translate('navbar.iconEmail') : 'Contact'}>
                    <IconButton>
                      <EmailIcon sx={{ width: '30px', height: '30px' }} />
                    </IconButton>
                  </Tooltip>
                </Link>
              </NavIconStyled>
            )}

            {session ? (
              <AuthMenuButton translate={translate} />
            ) : (
              navItems.login && (
                <NavIconStyled>
                  <Link href={withLocale(navItems.login.href)}>
                    <Tooltip title={translate ? translate('navbar.iconContact') : 'Account'}>
                      <IconButton>
                        <UserIcon sx={{ width: '30px', height: '30px' }} />
                      </IconButton>
                    </Tooltip>
                  </Link>
                </NavIconStyled>
              )
            )}

            <BurgerMenu translate={translate} />
            <ShoppingCartButton translate={translate} />

            <NavIconStyled>
              <Link href={withLocale('/help')}>
                <Tooltip title={translate ? translate('navbar.iconFaq') : 'FAQs'}>
                  <IconButton aria-label={translate ? translate('navbar.iconFaq') : 'FAQs'}>
                    <InfoOutlinedIcon sx={{ width: '30px', height: '30px' }} />
                  </IconButton>
                </Tooltip>
              </Link>
            </NavIconStyled>
          </Stack>
        </StyledCartBurgerMenuContainer>
      </Box>
    </StyledNavContainer>
  );
};

export default NavBar;
