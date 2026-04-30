'use client';
import NextLink, { LinkProps } from 'next/link';
import React from 'react';

type SxProp = React.CSSProperties | React.CSSProperties[];

interface Props extends LinkProps {
  href: string;
  children: React.ReactNode;
  sx?: SxProp;
  style?: React.CSSProperties;
}

const Link: React.FC<Props> = ({ href, children, sx, style, ...props }) => {
  // Normalize sx into a single style object
  const sxStyle = Array.isArray(sx)
    ? Object.assign({}, ...sx)
    : (sx as React.CSSProperties | undefined);

  const finalStyle: React.CSSProperties = {
    textDecoration: 'none',
    color: '#000',
    ...(sxStyle || {}),
    ...(style || {}),
  };

  return (
    <NextLink href={href} style={finalStyle} {...props}>
      {children}
    </NextLink>
  );
};

export default Link;
