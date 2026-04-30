'use client';
import React from 'react';
import { Accordion } from '../mui';
import {
  StyledAccordion,
  StyledContainerTwo,
  StyledContent,
  StyledContentContainer,
  StyledImageTwo,
  StyledTitleTwo,
} from './styles';

interface AccordionInfo {
  title: string;
  content: string;
}

interface Props {
  title: string;
  image: string;
  alt: string;
  accordionInfo: AccordionInfo[];
}

const EsimSectionAccordion: React.FC<Props> = ({ title, image, alt, accordionInfo }) => {
  return (
    <StyledContainerTwo>
      <StyledTitleTwo>{title}</StyledTitleTwo>
      <StyledContent>
        <StyledContentContainer>
          {accordionInfo.map((info, index) => (
            <StyledAccordion key={index}>
              <Accordion accordionTitle={info.title}>{info.content}</Accordion>
            </StyledAccordion>
          ))}
        </StyledContentContainer>
        <StyledImageTwo src={image} alt={alt} />
      </StyledContent>
    </StyledContainerTwo>
  );
};
export default EsimSectionAccordion;
