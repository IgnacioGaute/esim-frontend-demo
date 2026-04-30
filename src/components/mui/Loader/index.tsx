'use client';
import Image from 'next/image';
import React from 'react';
import planeGif from '../../../../public/gif/plane.gif';
import Box from '../Box';

interface Props {
  width?: number;
  height?: number;
}

const Loader: React.FC<Props> = ({ width = 250, height = 200 }) => {
  return (
    <Box width="100%" height="100%" justifyContent="center" alignItems="center" position="relative">
      <Image src={planeGif} alt="plane" width={width} height={height} />
    </Box>
  );
};

export default Loader;
