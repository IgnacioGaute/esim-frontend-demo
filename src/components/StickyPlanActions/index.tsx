'use client';
import { useParams } from 'next/navigation';
import React from 'react';
import { useShoppingCart } from '~/contexts';
import { bundlePrice } from '~/libs/bundlePrice';
import BundleAmountData from '../BundleAmountData';
import BundleDuration from '../BundleDuration';
import { Box } from '../mui';
import PlanActions from '../PlanActions';
import {
  StyledBundleCardDurationDays,
  StyledBundleCardPrice,
} from '../PlanDetail/components/BundleCard/styles';
import {
  StyledActionsntainer,
  StyledStickyAddToCartActions,
  StyledStickyContainer,
  StyledStickyDataAmount,
  StyledStickyTextContainer,
  StyledStickyValuesContainer,
} from './styles';

interface Props {
  translate?: any;
  texts?: any;
}

const StickyPlanActions: React.FC<Props> = ({ translate, texts }) => {
  const { isPlanActionsOnView, selectedBundle } = useShoppingCart(translate);
  const params = useParams();

  if (!params.iso) return null;

  return (
    <>
      {!isPlanActionsOnView && (
        <StyledActionsntainer>
          <StyledStickyContainer>
            <StyledStickyValuesContainer>
              <StyledStickyTextContainer>
                <Box>
                  <StyledBundleCardDurationDays>
                    <BundleDuration
                      bundleDuration={selectedBundle?.duration}
                      translate={translate}
                      texts={texts}
                    />
                  </StyledBundleCardDurationDays>

                  <StyledStickyDataAmount>
                    <BundleAmountData bundle={selectedBundle} translate={translate} texts={texts} />
                  </StyledStickyDataAmount>
                </Box>
                <StyledBundleCardPrice>
                  {bundlePrice(selectedBundle?.price as number)}
                </StyledBundleCardPrice>
              </StyledStickyTextContainer>
            </StyledStickyValuesContainer>
            <StyledStickyAddToCartActions>
              <PlanActions translate={translate} texts={texts} />
            </StyledStickyAddToCartActions>
          </StyledStickyContainer>
        </StyledActionsntainer>
      )}
    </>
  );
};

export default StickyPlanActions;
