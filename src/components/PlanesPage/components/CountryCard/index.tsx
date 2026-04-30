'use client';
import { usePathname } from 'next/navigation';
import React from 'react';
import {
  StyledResultCard,
  StyledResultCardBox,
  StyledResultCardFrom,
  StyledResultCardImage,
  StyledResultCardImageFlag,
  StyledResultCardImageFlagContainer,
  StyledResultCardPrice,
  StyledResultCardTitle,
} from './styles';

interface Props {
  lowestPriceBundle: any;
  country: any;
  translate?: any;
  lang?: string;
  isRegional?: boolean;
}

const CountryCard: React.FC<Props> = ({
  lowestPriceBundle,
  country,
  translate,
  lang,
  isRegional = false,
}) => {
  const pathname = usePathname();

  const cardPath = pathname.includes('reseller')
    ? `/reseller/plan/${country.iso}`
    : `/${lang}/plan/${country.iso}`;

  const isUnavailable = country?.enabled === false;

  return (
    <StyledResultCard
      href={cardPath}
      sx={{
        width: !isRegional ? '220px' : 'auto',
        paddingTop: !isRegional ? '0px' : '20px',
        opacity: isUnavailable ? 0.75 : 1,
      }}
    >
      {!isUnavailable && lowestPriceBundle && (
        <StyledResultCardImage
          src={lowestPriceBundle.imageUrl}
          alt={`Imagen del bundle para ${country.name}`}
          className="image-reference"
        />
      )}

      {country?.flag && (
        <StyledResultCardImageFlagContainer>
          <StyledResultCardImageFlag
            src={country.flag}
            alt={`Bandera de ${country.name}`}
            className="flag"
          />
        </StyledResultCardImageFlagContainer>
      )}

      <StyledResultCardBox>
        <StyledResultCardBox>
          <StyledResultCardTitle>
            {country.name}
            {isUnavailable && (
              <span style={{ color: '#C62828', marginLeft: 6, fontSize: '14px' }}>
                (No disponible)
              </span>
            )}
          </StyledResultCardTitle>

          {isUnavailable ? (
            <div>
              <StyledResultCardFrom style={{ color: '#C62828', fontSize: '14px' }}>
                {country?.unavailableMessage || 'Actualmente este destino no se encuentra disponible.'}
              </StyledResultCardFrom>
            </div>
          ) : (
            <>
              {lowestPriceBundle?.desp && (
                <div>
                  <StyledResultCardFrom style={{ fontSize: '16px' }}>
                    {lowestPriceBundle.desp}
                  </StyledResultCardFrom>
                </div>
              )}

              {lowestPriceBundle?.price && (
                <div>
                  <StyledResultCardFrom>
                    {translate ? translate('plan_detail_card.starting_from') : 'Desde: '}
                  </StyledResultCardFrom>
                  <StyledResultCardPrice>${lowestPriceBundle.price} USD</StyledResultCardPrice>
                </div>
              )}
            </>
          )}
        </StyledResultCardBox>
      </StyledResultCardBox>
    </StyledResultCard>
  );
};

export default CountryCard;