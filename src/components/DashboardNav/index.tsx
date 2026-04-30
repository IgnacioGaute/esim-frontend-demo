'use client';
import { signOut } from 'next-auth/react';
import { usePathname } from 'next/navigation';
import { useTranslateSite } from '~/hooks';
import { Text } from '../mui';
import { StyledImprovementsPrincipalBox, StyledImprovementsPrincipalLink } from './styles';

const DashboardNav = () => {
  const { translate } = useTranslateSite('improvementsSectionText');

  const pathname = usePathname();

  const leftSidebarItem = [
    {
      path: '/dashboard/esim-user-details',
      text: translate('link2'),
    },
    {
      path: '/dashboard/user',
      text: translate('link3'),
    },
  ];

  return (
    <>
      <StyledImprovementsPrincipalBox>
        {leftSidebarItem.map((item, index) => {
          return (
            <StyledImprovementsPrincipalLink href={item.path} key={index}>
              <Text
                fontFamily={'Montserrat'}
                fontWeight="700"
                sx={{ color: pathname.includes(item.path) ? '#007bff' : '#333' }}
              >
                {item.text}
              </Text>
            </StyledImprovementsPrincipalLink>
          );
        })}

        <StyledImprovementsPrincipalLink
          onClick={() => signOut({ redirect: true, callbackUrl: '/login' })}
          sx={{ color: '#0288d1', cursor: 'pointer' }}
        >
          <Text fontFamily={'Montserrat'} fontWeight="700">
            {translate('link4')}
          </Text>
        </StyledImprovementsPrincipalLink>
        <StyledImprovementsPrincipalLink href="/help">
          <Text fontFamily={'Montserrat'} fontWeight="700" sx={{ color: 'black' }}>
            FAQs
          </Text>
        </StyledImprovementsPrincipalLink>
      </StyledImprovementsPrincipalBox>
    </>
  );
};

export default DashboardNav;
