'use client';
import React from 'react';
import { useTranslateSite } from '~/hooks';
import {
  StyledDownloadButtonAndroid,
  StyledDownloadButtonApple,
  StyledDownloadButtons,
  StyledDownloadButtonsContainer,
  StyledDownloadButtonsText
} from './styles';

const AppDownloadButton: React.FC = () => {
  const { translate } = useTranslateSite('app_download_button');

  return (
    <StyledDownloadButtonsContainer>
      <StyledDownloadButtonsText className="texto-download" component="p">
        <span>
          {translate('download_message')}{' '}
          <b style={{ color: '#000' }}>{translate('download_message2')}</b>{' '}
          {translate('download_message3')}
        </span>
      </StyledDownloadButtonsText>

      <StyledDownloadButtons>
        {/* Google Play - Coming soon */}
        <div
          role="status"
          aria-label={`${translate('android_app')} - ${translate('coming_soon')}`}
          style={{ position: 'relative', display: 'inline-flex' }}
        >
          <StyledDownloadButtonAndroid
            className="android"
            aria-disabled="true"
            tabIndex={-1}
            style={{
              pointerEvents: 'none',
              opacity: 0.55,
              filter: 'grayscale(1)',
            }}
          >
            <img src="/images/gplay.svg" alt={translate('android_app')} />
          </StyledDownloadButtonAndroid>

          {/* Badge */}
          <span
            style={{
              position: 'absolute',
              top: -10,
              right: -10,
              padding: '4px 10px',
              borderRadius: 999,
              fontSize: 12,
              fontWeight: 700,
              background: '#111',
              color: '#fff',
              letterSpacing: 0.2,
              userSelect: 'none',
            }}
          >
            {translate('coming_soon')}
          </span>
        </div>

        {/* App Store - Coming soon */}
        <div
          role="status"
          aria-label={`${translate('soon_for_ios')} - ${translate('coming_soon')}`}
          style={{ position: 'relative', display: 'inline-flex' }}
        >
          <StyledDownloadButtonApple
            className="ios"
            aria-disabled="true"
            tabIndex={-1}
            style={{
              pointerEvents: 'none',
              opacity: 0.55,
              filter: 'grayscale(1)',
            }}
          >
            <img src="/images/apstore.png" alt={translate('soon_for_ios')} width={120} />
          </StyledDownloadButtonApple>

          {/* Badge */}
          <span
            style={{
              position: 'absolute',
              top: -10,
              right: -10,
              padding: '4px 10px',
              borderRadius: 999,
              fontSize: 12,
              fontWeight: 700,
              background: '#111',
              color: '#fff',
              letterSpacing: 0.2,
              userSelect: 'none',
            }}
          >
            {translate('coming_soon')}
          </span>
        </div>
      </StyledDownloadButtons>
    </StyledDownloadButtonsContainer>
  );
};

export default AppDownloadButton;
