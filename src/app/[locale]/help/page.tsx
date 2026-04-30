'use client';

import { Search } from '@mui/icons-material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import SlideshowIcon from '@mui/icons-material/Slideshow';
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Button,
  Container,
  Grid,
  IconButton,
  TextField,
  Typography,
} from '@mui/material';
import { useState } from 'react';
import { Layout } from '~/components';
import { HelpVideoModal } from '~/components/HelpVideoModal';
import Box from '~/components/mui/Box';
import { useTranslateSite } from '~/hooks';
import { StyledHelp } from './styles';

const QUESTION_TITLE_SX = {
  fontWeight: 600,
  fontSize: { xs: 16, md: 18 },
  lineHeight: 1.35,
};

const DETAILS_SX = {
  '& p, div': { fontSize: '16px', fontFamily: 'unset' },
  '& .MuiTypography-body2': { fontSize: '15px' },
};

const Index: React.FC<any> = ({ params: { locale } }) => {
  const { translate, lang } = useTranslateSite('help_section');
  const [expanded, setExpanded] = useState<string | false>(false);
  const [expanded2, setExpanded2] = useState<string | false>(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [openModalVideoHelp, setOpenModalVideoHelp] = useState(false);
  const [titleVideoHelp, setTitleVideoHelp] = useState('');
  const [urlVideoHelp, setUrlVideoHelp] = useState('');

  const handleChangeColomn1 =
    (panel: string) => (_e: React.SyntheticEvent, newExpanded: boolean) => {
      setExpanded(newExpanded ? panel : false);
    };

  const handleChangeColomn2 =
    (panel: string) => (_e: React.SyntheticEvent, newExpanded: boolean) => {
      setExpanded2(newExpanded ? panel : false);
    };

  const handleSearch = (query: string) => {
    const toLowerQuery = query.toLowerCase();
    setSearchQuery(toLowerQuery);
  };

const visibleAccordion = (tKey: string) => {
  if (!searchQuery.trim()) return 'block';
  const label = translate(tKey) || '';
  return label.toLowerCase().includes(searchQuery) ? 'block' : 'none';
};


  const setTitleAndUrlVideoHelp = (title: string, urlVideo: string) => {
    setTitleVideoHelp(title);
    setUrlVideoHelp(urlVideo);
    setOpenModalVideoHelp(true);
  };

  return (
    <Layout>
      <Container maxWidth="lg">
        <HelpVideoModal
          open={openModalVideoHelp}
          handleClose={() => setOpenModalVideoHelp(false)}
          title={titleVideoHelp}
          urlVideo={urlVideoHelp}
        />

        {/* Header sin imagen, título más grande */}
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            mt: { xs: 6, md: 8 },
            mb: { xs: 4, md: 6 },
          }}
        >
          <Typography
            variant="h3"
            component="h1"
            sx={{ fontWeight: 800, color: '#0b3377', textAlign: 'center', letterSpacing: 0.2 }}
          >
            {translate('help')}
          </Typography>
        </Box>

        <StyledHelp>
          <TextField
            variant="outlined"
            placeholder={translate('FAQs')}
            value={searchQuery}
            onChange={e => handleSearch(e.target.value)}
            fullWidth
            margin="normal"
            InputProps={{
              endAdornment: (
                <Box>
                  <IconButton style={{ backgroundColor: 'rgba(0, 0, 0, 0.54)', color: '#fff' }}>
                    <Search />
                  </IconButton>
                </Box>
              ),
            }}
          />

          <br />
          <br />

          <Grid container spacing={2}>
            {/* Columna izquierda */}
            <Grid item xs={12} md={6}>
              <Accordion
                expanded={expanded === 'panel1'}
                onChange={handleChangeColomn1('panel1')}
                sx={{ display: visibleAccordion(translate('how_to_know_esim_enabled')) }}
              >
                <AccordionSummary
                  sx={{ borderBottom: '1px solid lightgrey' }}
                  expandIcon={<ExpandMoreIcon />}
                >
                  <Typography sx={QUESTION_TITLE_SX}>
                    {translate('how_to_know_esim_enabled')}
                  </Typography>
                </AccordionSummary>
                <AccordionDetails sx={DETAILS_SX}>
                  <Typography>
                    <strong>1.</strong> {translate('list_team_enabled')}
                  </Typography>
                  <Box px={1} py={0.5} mb={1}>
                    <Typography fontWeight="400" variant="body2" fontSize="13px">
                      <strong>a.</strong> {translate('list_team_enabled_a')}
                    </Typography>
                    <Typography fontWeight="400" variant="body2" fontSize="13px">
                      <strong>b.</strong> {translate('list_team_enabled_b')}
                    </Typography>
                  </Box>
                  <Typography>
                    <strong>2.</strong> Revisa bien:
                  </Typography>
                  <Box px={1} py={0.5} mb={1}>
                    <Typography fontWeight="400" variant="body2" fontSize="13px">
                      <strong>IOS:</strong> {translate('list_team_enabled_ios')}
                      <Button
                        variant="text"
                        color="primary"
                        size="small"
                        sx={{ px: 1, minWidth: 'auto' }}
                        onClick={() =>
                          setTitleAndUrlVideoHelp(
                            `${translate('how_to_know_esim_enabled')} IOS:`,
                            translate('how_to_know_esim_enabled_video_url')
                          )
                        }
                      >
                        <SlideshowIcon />
                      </Button>
                    </Typography>
                    <br />
                    <Typography fontWeight="400" variant="body2" fontSize="13px">
                      <strong>Android:</strong> {translate('list_team_enabled_android')}
                      <Button
                        variant="text"
                        color="primary"
                        size="small"
                        sx={{ px: 1, minWidth: 'auto' }}
                        onClick={() =>
                          setTitleAndUrlVideoHelp(
                            `${translate('how_to_know_esim_enabled')} Android:`,
                            translate('how_to_know_esim_enabled_video_url2')
                          )
                        }
                      >
                        <SlideshowIcon />
                      </Button>
                    </Typography>
                  </Box>
                  <Typography fontWeight="400" variant="body2" fontSize="13px">
                    <strong>{translate('list_team_enabled_note')}</strong>{' '}
                    <i>{translate('list_team_enabled_note_text')}</i>{' '}
                    <strong>
                      <i>{translate('note_frecuently')}</i>
                    </strong>{' '}
                  </Typography>
                </AccordionDetails>
              </Accordion>

              <Accordion
                expanded={expanded === 'panel2'}
                onChange={handleChangeColomn1('panel2')}
                sx={{ display: visibleAccordion(translate('how_install_activate_esim')) }}
              >
                <AccordionSummary
                  sx={{ borderBottom: '1px solid lightgrey' }}
                  expandIcon={<ExpandMoreIcon />}
                >
                  <Typography sx={QUESTION_TITLE_SX}>
                    {translate('how_install_activate_esim')}
                  </Typography>
                </AccordionSummary>
                <AccordionDetails sx={DETAILS_SX}>
                  <Typography>
                    <strong>IOS:</strong> {translate('how_install_activate_esim_a')}
                    <Button
                      variant="text"
                      color="primary"
                      size="small"
                      sx={{ px: 1, minWidth: 'auto' }}
                      onClick={() =>
                        setTitleAndUrlVideoHelp(
                          `${translate('how_install_activate_esim')} IOS:`,
                          translate('how_install_activate_esim_video_url')
                        )
                      }
                    >
                      <SlideshowIcon />
                    </Button>
                  </Typography>
                  <Box px={1} py={0.5} mb={1}>
                    <Typography variant="body2">
                      <strong>{translate('install')} -</strong> {translate('two_form')}:
                    </Typography>
                    <Typography fontWeight="400" variant="body2" fontSize="13px">
                      <strong>a.</strong> {translate('how_install_activate_esim_a')}
                    </Typography>
                    <Typography fontWeight="400" variant="body2" fontSize="13px">
                      <strong>b.</strong> {translate('how_install_activate_esim_b')}
                    </Typography>
                    <br />
                    <Typography variant="body2">
                      <strong>{translate('activate')}:</strong>
                    </Typography>
                    <Typography fontWeight="400" variant="body2" fontSize="13px">
                      <strong>a.</strong> {translate('how_install_activate_esim_a2')}
                    </Typography>
                  </Box>
                  <Typography>
                    <strong>Android:</strong> {translate('how_install_activate_esim_android_a')}
                    <Button
                      variant="text"
                      color="primary"
                      size="small"
                      sx={{ px: 1, minWidth: 'auto' }}
                      onClick={() =>
                        setTitleAndUrlVideoHelp(
                          `${translate('how_install_activate_esim')} Android:`,
                          translate('how_install_activate_esim_video_url2')
                        )
                      }
                    >
                      <SlideshowIcon />
                    </Button>
                  </Typography>
                  <Box px={1} py={0.5} mb={1}>
                    <Typography variant="body2">
                      <strong>{translate('install')}:</strong>
                    </Typography>
                    <Typography fontWeight="400" variant="body2" fontSize="13px">
                      <strong>a.</strong> {translate('how_install_activate_esim_android_a')}
                    </Typography>
                    <br />
                    <Typography variant="body2">
                      <strong>{translate('activate')}:</strong>
                    </Typography>
                    <Typography fontWeight="400" variant="body2" fontSize="13px">
                      <strong>a.</strong> {translate('how_install_activate_esim_android_a2')}
                    </Typography>
                  </Box>
                  <Typography fontWeight="400" variant="body2" fontSize="13px">
                    <strong>{translate('install')} -</strong>{' '}
                    <i>{translate('how_install_activate_esim_note')}</i>
                    <br />
                    <i>
                      <strong>{translate('note')}:</strong>{' '}
                      {translate('how_install_activate_esim_note2')}
                    </i>
                    <br />
                    <strong>{translate('activate')} -</strong> {translate('remember')}{' '}
                    <strong style={{ color: 'red' }}>{translate('note_frecuently')}</strong>
                  </Typography>
                </AccordionDetails>
              </Accordion>

              <Accordion
                expanded={expanded === 'panel3'}
                onChange={handleChangeColomn1('panel3')}
                sx={{ display: visibleAccordion(translate('how_to_activate_android_esim')) }}
              >
                <AccordionSummary
                  sx={{ borderBottom: '1px solid lightgrey' }}
                  expandIcon={<ExpandMoreIcon />}
                >
                  <Box
                    display="flex"
                    alignItems="center"
                    flexDirection="row"
                    justifyContent="space-between"
                    width="100%"
                  >
                    <Typography sx={QUESTION_TITLE_SX} flex={1}>
                      {translate('how_to_activate_android_esim')}
                    </Typography>
                    <Button
                      variant="text"
                      color="primary"
                      size="small"
                      onClick={() =>
                        setTitleAndUrlVideoHelp(
                          translate('how_to_activate_android_esim'),
                          translate('how_to_activate_android_esim_video_url')
                        )
                      }
                    >
                      <SlideshowIcon />
                    </Button>
                  </Box>
                </AccordionSummary>
                <AccordionDetails sx={DETAILS_SX}>
                  <Typography>
                    <strong>1.</strong> {translate('open_settings_connections').replace('1.', ' ')}
                  </Typography>
                  <Typography>
                    <strong>2.</strong> {translate('select_new_esim').replace('2.', ' ')}
                  </Typography>
                  <Box px={1} py={0.5}>
                    <Typography fontWeight="400" variant="body2" fontSize="13px">
                      <strong>a.</strong> {translate('turn_on_data_roaming').replace('3.', ' ')}
                    </Typography>
                  </Box>
                </AccordionDetails>
              </Accordion>

              <Accordion
                expanded={expanded === 'panel4'}
                onChange={handleChangeColomn1('panel4')}
                sx={{ display: visibleAccordion(translate('can_use_esim')) }}
              >
                <AccordionSummary
                  sx={{ borderBottom: '1px solid lightgrey' }}
                  expandIcon={<ExpandMoreIcon />}
                >
                  <Box
                    display="flex"
                    alignItems="center"
                    flexDirection="row"
                    justifyContent="space-between"
                    width="100%"
                  >
                    <Typography sx={QUESTION_TITLE_SX} flex={1}>
                      {translate('can_use_esim')}
                    </Typography>
                    <Button
                      variant="text"
                      color="primary"
                      size="small"
                      onClick={() =>
                        setTitleAndUrlVideoHelp(
                          translate('can_use_esim'),
                          translate('can_use_esim_video_url')
                        )
                      }
                    >
                      <SlideshowIcon />
                    </Button>
                  </Box>
                </AccordionSummary>
                <AccordionDetails sx={DETAILS_SX}>
                  <Typography>{translate('can_use_esim_text')}</Typography>
                  <Typography>
                    <strong>IOS:</strong> {translate('can_use_esim_ios')}
                  </Typography>
                  <Typography>
                    <strong>Android:</strong> {translate('can_use_esim_android')}
                  </Typography>
                  <Typography fontWeight="400" variant="body2" fontSize="13px">
                    <strong>{translate('note')}:</strong> <i>{translate('can_use_esim_note')}</i>
                  </Typography>
                </AccordionDetails>
              </Accordion>

              <Accordion
                expanded={expanded === 'panel5'}
                onChange={handleChangeColomn1('panel5')}
                sx={{ display: visibleAccordion(translate('when_my_data_plan_start')) }}
              >
                <AccordionSummary
                  sx={{ borderBottom: '1px solid lightgrey' }}
                  expandIcon={<ExpandMoreIcon />}
                >
                  <Box
                    display="flex"
                    alignItems="center"
                    flexDirection="row"
                    justifyContent="space-between"
                    width="100%"
                  >
                    <Typography sx={QUESTION_TITLE_SX} flex={1}>
                      {translate('when_my_data_plan_start')}
                    </Typography>
                    <Button
                      variant="text"
                      color="primary"
                      size="small"
                      onClick={() =>
                        setTitleAndUrlVideoHelp(
                          translate('when_my_data_plan_start'),
                          translate('when_my_data_plan_start_video_url')
                        )
                      }
                    >
                      <SlideshowIcon />
                    </Button>
                  </Box>
                </AccordionSummary>
                <AccordionDetails sx={DETAILS_SX}>
                  <Typography>{translate('when_my_data_plan_start_text')}</Typography>
                </AccordionDetails>
              </Accordion>

              <Accordion
                expanded={expanded === 'panel6'}
                onChange={handleChangeColomn1('panel6')}
                sx={{ display: visibleAccordion(translate('when_receive_my_esim')) }}
              >
                <AccordionSummary
                  sx={{ borderBottom: '1px solid lightgrey' }}
                  expandIcon={<ExpandMoreIcon />}
                >
                  <Box
                    display="flex"
                    alignItems="center"
                    flexDirection="row"
                    justifyContent="space-between"
                    width="100%"
                  >
                    <Typography sx={QUESTION_TITLE_SX} flex={1}>
                      {translate('when_receive_my_esim')}
                    </Typography>
                    <Button
                      variant="text"
                      color="primary"
                      size="small"
                      onClick={() =>
                        setTitleAndUrlVideoHelp(
                          translate('when_receive_my_esim'),
                          translate('when_receive_my_esim_video_url')
                        )
                      }
                    >
                      <SlideshowIcon />
                    </Button>
                  </Box>
                </AccordionSummary>
                <AccordionDetails sx={DETAILS_SX}>
                  <Typography>{translate('when_receive_my_esim_text')}</Typography>
                </AccordionDetails>
              </Accordion>

              <Accordion
                expanded={expanded === 'panel7'}
                onChange={handleChangeColomn1('panel7')}
                sx={{ display: visibleAccordion(translate('how_my_number_in_WhatsApp')) }}
              >
                <AccordionSummary
                  sx={{ borderBottom: '1px solid lightgrey' }}
                  expandIcon={<ExpandMoreIcon />}
                >
                  <Box
                    display="flex"
                    alignItems="center"
                    flexDirection="row"
                    justifyContent="space-between"
                    width="100%"
                  >
                    <Typography sx={QUESTION_TITLE_SX} flex={1}>
                      {translate('how_my_number_in_WhatsApp')}
                    </Typography>
                    <Button
                      variant="text"
                      color="primary"
                      size="small"
                      onClick={() =>
                        setTitleAndUrlVideoHelp(
                          translate('how_my_number_in_WhatsApp'),
                          translate('how_my_number_in_WhatsApp_video_url')
                        )
                      }
                    >
                      <SlideshowIcon />
                    </Button>
                  </Box>
                </AccordionSummary>
                <AccordionDetails sx={DETAILS_SX}>
                  <Typography>{translate('how_my_number_in_WhatsApp_text')}</Typography>
                </AccordionDetails>
              </Accordion>

              <Accordion
                expanded={expanded === 'panel8'}
                onChange={handleChangeColomn1('panel8')}
                sx={{ display: visibleAccordion(translate('what_speed_will_have')) }}
              >
                <AccordionSummary
                  sx={{ borderBottom: '1px solid lightgrey' }}
                  expandIcon={<ExpandMoreIcon />}
                >
                  <Box
                    display="flex"
                    alignItems="center"
                    flexDirection="row"
                    justifyContent="space-between"
                    width="100%"
                  >
                    <Typography sx={QUESTION_TITLE_SX} flex={1}>
                      {translate('what_speed_will_have')}
                    </Typography>
                    <Button
                      variant="text"
                      color="primary"
                      size="small"
                      onClick={() =>
                        setTitleAndUrlVideoHelp(
                          translate('what_speed_will_have'),
                          translate('what_speed_will_have_video_url')
                        )
                      }
                    >
                      <SlideshowIcon />
                    </Button>
                  </Box>
                </AccordionSummary>
                <AccordionDetails sx={DETAILS_SX}>
                  <Typography>{translate('what_speed_will_have_text')}</Typography>
                </AccordionDetails>
              </Accordion>

              <Accordion
                expanded={expanded === 'panel9'}
                onChange={handleChangeColomn1('panel9')}
                sx={{ display: visibleAccordion(translate('can_call_sms_my_esim')) }}
              >
                <AccordionSummary
                  sx={{ borderBottom: '1px solid lightgrey' }}
                  expandIcon={<ExpandMoreIcon />}
                >
                  <Box
                    display="flex"
                    alignItems="center"
                    flexDirection="row"
                    justifyContent="space-between"
                    width="100%"
                  >
                    <Typography sx={QUESTION_TITLE_SX} flex={1}>
                      {translate('can_call_sms_my_esim')}
                    </Typography>
                    <Button
                      variant="text"
                      color="primary"
                      size="small"
                      onClick={() =>
                        setTitleAndUrlVideoHelp(
                          translate('can_call_sms_my_esim'),
                          translate('can_call_sms_my_esim_video_url')
                        )
                      }
                    >
                      <SlideshowIcon />
                    </Button>
                  </Box>
                </AccordionSummary>
                <AccordionDetails sx={DETAILS_SX}>
                  <Typography>{translate('can_call_sms_my_esim_text')}</Typography>
                </AccordionDetails>
              </Accordion>

              <Accordion
                expanded={expanded === 'panel10'}
                onChange={handleChangeColomn1('panel10')}
                sx={{ display: visibleAccordion(translate('can_use_my_sim_card_esim')) }}
              >
                <AccordionSummary
                  sx={{ borderBottom: '1px solid lightgrey' }}
                  expandIcon={<ExpandMoreIcon />}
                >
                  <Box
                    display="flex"
                    alignItems="center"
                    flexDirection="row"
                    justifyContent="space-between"
                    width="100%"
                  >
                    <Typography sx={QUESTION_TITLE_SX} flex={1}>
                      {translate('can_use_my_sim_card_esim')}
                    </Typography>
                    <Button
                      variant="text"
                      color="primary"
                      size="small"
                      onClick={() =>
                        setTitleAndUrlVideoHelp(
                          translate('can_use_my_sim_card_esim'),
                          translate('can_use_my_sim_card_esim_video_url')
                        )
                      }
                    >
                      <SlideshowIcon />
                    </Button>
                  </Box>
                </AccordionSummary>
                <AccordionDetails sx={DETAILS_SX}>
                  <Typography>{translate('can_use_my_sim_card_esim_text')}</Typography>
                  <Typography>
                    <strong>IOS:</strong> {translate('can_use_my_sim_card_esim_ios')}
                  </Typography>
                  <Typography>
                    <strong>Android:</strong> {translate('can_use_my_sim_card_esim_android')}
                  </Typography>
                  <Typography fontWeight="400" variant="body2" fontSize="13px">
                    <strong>{translate('note')}:</strong>{' '}
                    <i>{translate('can_use_my_sim_card_esim_note')}</i>
                  </Typography>
                </AccordionDetails>
              </Accordion>

              <Accordion
                expanded={expanded === 'panel11'}
                onChange={handleChangeColomn1('panel11')}
                sx={{ display: visibleAccordion(translate('should_activate_roaming_my_phone')) }}
              >
                <AccordionSummary
                  sx={{ borderBottom: '1px solid lightgrey' }}
                  expandIcon={<ExpandMoreIcon />}
                >
                  <Box
                    display="flex"
                    alignItems="center"
                    flexDirection="row"
                    justifyContent="space-between"
                    width="100%"
                  >
                    <Typography sx={QUESTION_TITLE_SX} flex={1}>
                      {translate('should_activate_roaming_my_phone')}
                    </Typography>
                    <Button
                      variant="text"
                      color="primary"
                      size="small"
                      onClick={() =>
                        setTitleAndUrlVideoHelp(
                          translate('should_activate_roaming_my_phone'),
                          translate('should_activate_roaming_my_phone_video_url')
                        )
                      }
                    >
                      <SlideshowIcon />
                    </Button>
                  </Box>
                </AccordionSummary>
                <AccordionDetails sx={DETAILS_SX}>
                  <Typography>{translate('should_activate_roaming_my_phone_text')}</Typography>
                </AccordionDetails>
              </Accordion>

              <Accordion
                expanded={expanded === 'panel12'}
                onChange={handleChangeColomn1('panel12')}
                sx={{ display: visibleAccordion(translate('what_my_data_validity_days')) }}
              >
                <AccordionSummary
                  sx={{ borderBottom: '1px solid lightgrey' }}
                  expandIcon={<ExpandMoreIcon />}
                >
                  <Box
                    display="flex"
                    alignItems="center"
                    flexDirection="row"
                    justifyContent="space-between"
                    width="100%"
                  >
                    <Typography sx={QUESTION_TITLE_SX} flex={1}>
                      {translate('what_my_data_validity_days')}
                    </Typography>
                    <Button
                      variant="text"
                      color="primary"
                      size="small"
                      onClick={() =>
                        setTitleAndUrlVideoHelp(
                          translate('what_my_data_validity_days'),
                          translate('what_my_data_validity_days_video_url')
                        )
                      }
                    >
                      <SlideshowIcon />
                    </Button>
                  </Box>
                </AccordionSummary>
                <AccordionDetails sx={DETAILS_SX}>
                  <Typography>{translate('what_my_data_validity_days_text')}</Typography>
                </AccordionDetails>
              </Accordion>

              <Accordion
                expanded={expanded === 'panel13'}
                onChange={handleChangeColomn1('panel13')}
                sx={{ display: visibleAccordion(translate('how_install_your_manually')) }}
              >
                <AccordionSummary
                  sx={{ borderBottom: '1px solid lightgrey' }}
                  expandIcon={<ExpandMoreIcon />}
                >
                  <Typography sx={QUESTION_TITLE_SX}>
                    {translate('how_install_your_manually')}
                  </Typography>
                </AccordionSummary>
                <AccordionDetails sx={DETAILS_SX}>
                  <Typography>
                    <strong>iPhone:</strong> {translate('how_install_your_manually_iphone1')}
                    <Button
                      variant="text"
                      color="primary"
                      size="small"
                      sx={{ px: 1, minWidth: 'auto' }}
                      onClick={() =>
                        setTitleAndUrlVideoHelp(
                          `${translate('how_install_your_manually')} iPhone:`,
                          translate('how_install_your_manually_video_url')
                        )
                      }
                    >
                      <SlideshowIcon />
                    </Button>
                  </Typography>
                  <Box px={1} py={0.5} mb={1}>
                    <Typography variant="body2">
                      <strong>1.</strong> {translate('how_install_your_manually_iphone1')}
                    </Typography>
                  </Box>
                  <Typography>
                    <strong>Android:</strong> {translate('how_install_your_manually_android1')}
                    <Button
                      variant="text"
                      color="primary"
                      size="small"
                      sx={{ px: 1, minWidth: 'auto' }}
                      onClick={() =>
                        setTitleAndUrlVideoHelp(
                          `${translate('how_install_your_manually')} Android:`,
                          translate('how_install_your_manually_video_url2')
                        )
                      }
                    >
                      <SlideshowIcon />
                    </Button>
                  </Typography>
                  <Box px={1} py={0.5} mb={1}>
                    <Typography variant="body2">
                      <strong>1.</strong> {translate('how_install_your_manually_android1')}
                    </Typography>
                  </Box>
                </AccordionDetails>
              </Accordion>

              <Box mt={2}>
                <Accordion
                  expanded={expanded2 === 'panel14'}
                  onChange={handleChangeColomn2('panel14')}
                >
                  <AccordionSummary
                    sx={{ borderBottom: '1px solid lightgrey' }}
                    expandIcon={<ExpandMoreIcon />}
                  >
                    <Typography sx={QUESTION_TITLE_SX}>
                      {translate('compatibility_search_question')}
                    </Typography>
                  </AccordionSummary>
                  <AccordionDetails sx={DETAILS_SX}>
                    <Typography>{translate('compatibility_search_answer')}</Typography>
                  </AccordionDetails>
                </Accordion>

                <Accordion
                  expanded={expanded2 === 'panel15'}
                  onChange={handleChangeColomn2('panel15')}
                >
                  <AccordionSummary
                    sx={{ borderBottom: '1px solid lightgrey' }}
                    expandIcon={<ExpandMoreIcon />}
                  >
                    <Typography sx={QUESTION_TITLE_SX}>
                      {translate('compatibility_interpret_question')}
                    </Typography>
                  </AccordionSummary>
                  <AccordionDetails sx={DETAILS_SX}>
                    <Typography>{translate('compatibility_interpret_answer')}</Typography>
                  </AccordionDetails>
                </Accordion>

              <Accordion
                expanded={expanded === "panel19"}
                onChange={handleChangeColomn1("panel19")}
                sx={{ display: visibleAccordion(translate("what_is_esim_question")) }}
              >
                <AccordionSummary
                  sx={{ borderBottom: "1px solid lightgrey" }}
                  expandIcon={<ExpandMoreIcon />}
                >
                  <Box
                    display="flex"
                    alignItems="center"
                    flexDirection="row"
                    justifyContent="space-between"
                    width="100%"
                  >
                    <Typography sx={QUESTION_TITLE_SX} flex={1}>
                      {translate("what_is_esim_question")}
                    </Typography>

                    <Button
                      variant="text"
                      color="primary"
                      size="small"
                      sx={{ px: 1, minWidth: "auto" }}
                      onClick={(e) => {
                        e.stopPropagation();
                        setTitleAndUrlVideoHelp(
                          translate("what_is_esim_question"),
                          translate("what_is_esim_video_url")
                        );
                      }}
                    >
                      <SlideshowIcon />
                    </Button>
                  </Box>
                </AccordionSummary>

                {/* VACÍO */}
                <AccordionDetails sx={{ p: 0 }} />
              </Accordion>

              </Box>
            </Grid>

            {/* Columna derecha */}
            <Grid item xs={12} md={6}>
              <Accordion
                expanded={expanded2 === 'panel1'}
                onChange={handleChangeColomn2('panel1')}
                sx={{ display: visibleAccordion(translate('can_continue_use_my_primary_number')) }}
              >
                <AccordionSummary
                  sx={{ borderBottom: '1px solid lightgrey' }}
                  expandIcon={<ExpandMoreIcon />}
                >
                  <Box
                    display="flex"
                    alignItems="center"
                    flexDirection="row"
                    justifyContent="space-between"
                    width="100%"
                  >
                    <Typography sx={QUESTION_TITLE_SX} flex={1}>
                      {translate('can_continue_use_my_primary_number')}
                    </Typography>
                    <Button
                      variant="text"
                      color="primary"
                      size="small"
                      onClick={() =>
                        setTitleAndUrlVideoHelp(
                          translate('can_continue_use_my_primary_number'),
                          translate('can_continue_use_my_primary_number_video_url')
                        )
                      }
                    >
                      <SlideshowIcon />
                    </Button>
                  </Box>
                </AccordionSummary>
                <AccordionDetails sx={DETAILS_SX}>
                  <Typography>{translate('can_continue_use_my_primary_number_text')}</Typography>
                </AccordionDetails>
              </Accordion>

              <Accordion
                expanded={expanded2 === 'panel2'}
                onChange={handleChangeColomn2('panel2')}
                sx={{ display: visibleAccordion(translate('why_esim_not_activating')) }}
              >
                <AccordionSummary
                  sx={{ borderBottom: '1px solid lightgrey' }}
                  expandIcon={<ExpandMoreIcon />}
                >
                  <Box
                    display="flex"
                    alignItems="center"
                    flexDirection="row"
                    justifyContent="space-between"
                    width="100%"
                  >
                    <Typography sx={QUESTION_TITLE_SX} flex={1}>
                      {translate('why_esim_not_activating')}
                    </Typography>
                    <Button
                      variant="text"
                      color="primary"
                      size="small"
                      onClick={() =>
                        setTitleAndUrlVideoHelp(
                          translate('why_esim_not_activating'),
                          translate('why_esim_not_activating_video_url')
                        )
                      }
                    >
                      <SlideshowIcon />
                    </Button>
                  </Box>
                </AccordionSummary>
                <AccordionDetails sx={DETAILS_SX}>
                  <Typography>
                    {translate('why_esim_not_activating_text')}{' '}
                    <strong>{translate('email_support')}</strong>
                  </Typography>
                </AccordionDetails>
              </Accordion>

              <Accordion
                expanded={expanded2 === 'panel3'}
                onChange={handleChangeColomn2('panel3')}
                sx={{ display: visibleAccordion(translate('What_security_available_esims')) }}
              >
                <AccordionSummary
                  sx={{ borderBottom: '1px solid lightgrey' }}
                  expandIcon={<ExpandMoreIcon />}
                >
                  <Box
                    display="flex"
                    alignItems="center"
                    flexDirection="row"
                    justifyContent="space-between"
                    width="100%"
                  >
                    <Typography sx={QUESTION_TITLE_SX} flex={1}>
                      {translate('What_security_available_esims')}
                    </Typography>
                    <Button
                      variant="text"
                      color="primary"
                      size="small"
                      onClick={() =>
                        setTitleAndUrlVideoHelp(
                          translate('What_security_available_esims'),
                          translate('What_security_available_esims_video_url')
                        )
                      }
                    >
                      <SlideshowIcon />
                    </Button>
                  </Box>
                </AccordionSummary>
                <AccordionDetails sx={DETAILS_SX}>
                  <Typography>{translate('What_security_available_esims_text')}</Typography>
                </AccordionDetails>
              </Accordion>

              <Accordion
                expanded={expanded2 === 'panel4'}
                onChange={handleChangeColomn2('panel4')}
                sx={{ display: visibleAccordion(translate('could_my_internet_my_airtime_esim')) }}
              >
                <AccordionSummary
                  sx={{ borderBottom: '1px solid lightgrey' }}
                  expandIcon={<ExpandMoreIcon />}
                >
                  <Typography sx={QUESTION_TITLE_SX}>
                    {translate('could_my_internet_my_airtime_esim')}
                  </Typography>
                </AccordionSummary>
                <AccordionDetails sx={DETAILS_SX}>
                  <Typography>{translate('could_my_internet_my_airtime_esim_text')}</Typography>
                </AccordionDetails>
              </Accordion>

              <Accordion
                expanded={expanded2 === 'panel5'}
                onChange={handleChangeColomn2('panel5')}
                sx={{ display: visibleAccordion(translate('can_share_data_with_devices')) }}
              >
                <AccordionSummary
                  sx={{ borderBottom: '1px solid lightgrey' }}
                  expandIcon={<ExpandMoreIcon />}
                >
                  <Box
                    display="flex"
                    alignItems="center"
                    flexDirection="row"
                    justifyContent="space-between"
                    width="100%"
                  >
                    <Typography sx={QUESTION_TITLE_SX} flex={1}>
                      {translate('can_share_data_with_devices')}
                    </Typography>
                    <Button
                      variant="text"
                      color="primary"
                      size="small"
                      onClick={() =>
                        setTitleAndUrlVideoHelp(
                          translate('can_share_data_with_devices'),
                          translate('can_share_data_with_devices_video_url')
                        )
                      }
                    >
                      <SlideshowIcon />
                    </Button>
                  </Box>
                </AccordionSummary>
                <AccordionDetails sx={DETAILS_SX}>
                  <Typography>{translate('can_share_data_with_devices_text')}</Typography>
                </AccordionDetails>
              </Accordion>

              <Accordion
                expanded={expanded2 === 'panel6'}
                onChange={handleChangeColomn2('panel6')}
                sx={{ display: visibleAccordion('can_use_esim_different_devices') }}
              >
                <AccordionSummary
                  expandIcon={<ExpandMoreIcon />}
                  sx={{
                    borderBottom: '1px solid lightgrey',
                    '& .MuiAccordionSummary-content': {
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: 1,
                      width: '100%',
                      margin: 0,
                    },
                  }}
                >
                  <Typography sx={{ ...QUESTION_TITLE_SX, flex: 1, minWidth: 0 }}>
                    {translate('can_use_esim_different_devices')}
                  </Typography>

                  <Button
                    variant="text"
                    color="primary"
                    size="small"
                    sx={{ minWidth: 'auto', flexShrink: 0 }}
                    onClick={(e) => {
                      e.stopPropagation();
                      setTitleAndUrlVideoHelp(
                        translate('can_use_esim_different_devices'),
                        translate('can_use_esim_different_devices_video_url')
                      );
                    }}
                  >
                    <SlideshowIcon />
                  </Button>
                </AccordionSummary>

                <AccordionDetails sx={DETAILS_SX}>
                  <Typography>{translate('can_use_esim_different_devices_text')}</Typography>
                </AccordionDetails>
              </Accordion>



              <Accordion
                expanded={expanded2 === 'panel7'}
                onChange={handleChangeColomn2('panel7')}
                sx={{ display: visibleAccordion(translate('does_esim_affect_performance')) }}
              >
                <AccordionSummary
                  sx={{ borderBottom: '1px solid lightgrey' }}
                  expandIcon={<ExpandMoreIcon />}
                >
                  <Box
                    display="flex"
                    alignItems="center"
                    flexDirection="row"
                    justifyContent="space-between"
                    width="100%"
                  >
                    <Typography sx={QUESTION_TITLE_SX} flex={1}>
                      {translate('does_esim_affect_performance')}
                    </Typography>
                    <Button
                      variant="text"
                      color="primary"
                      size="small"
                      onClick={() =>
                        setTitleAndUrlVideoHelp(
                          translate('does_esim_affect_performance'),
                          translate('does_esim_affect_performance_video_url')
                        )
                      }
                    >
                      <SlideshowIcon />
                    </Button>
                  </Box>
                </AccordionSummary>
                <AccordionDetails sx={DETAILS_SX}>
                  <Typography>{translate('no_performance_effect')}</Typography>
                </AccordionDetails>
              </Accordion>

              <Accordion
                expanded={expanded2 === 'panel8'}
                onChange={handleChangeColomn2('panel8')}
                sx={{ display: visibleAccordion(translate('deleted_code_what')) }}
              >
                <AccordionSummary
                  sx={{ borderBottom: '1px solid lightgrey' }}
                  expandIcon={<ExpandMoreIcon />}
                >
                  <Box
                    display="flex"
                    alignItems="center"
                    flexDirection="row"
                    justifyContent="space-between"
                    width="100%"
                  >
                    <Typography sx={QUESTION_TITLE_SX} flex={1}>
                      {translate('deleted_code_what')}
                    </Typography>
                    <Button
                      variant="text"
                      color="primary"
                      size="small"
                      onClick={() =>
                        setTitleAndUrlVideoHelp(
                          translate('deleted_code_what'),
                          translate('deleted_code_what_video_url')
                        )
                      }
                    >
                      <SlideshowIcon />
                    </Button>
                  </Box>
                </AccordionSummary>
                <AccordionDetails sx={DETAILS_SX}>
                  <Typography>
                    {translate('deleted_code_what_text1')}{' '}
                    <strong>{translate('email_support')}</strong>{' '}
                    {translate('deleted_code_what_text2')}{' '}
                    <strong>{translate('phone_support')}</strong>{' '}
                    {translate('deleted_code_what_text3')}
                  </Typography>
                </AccordionDetails>
              </Accordion>

              <Accordion
                expanded={expanded2 === 'panel9'}
                onChange={handleChangeColomn2('panel9')}
                sx={{ display: visibleAccordion(translate('what_happens_if_device_lost')) }}
              >
                <AccordionSummary
                  sx={{ borderBottom: '1px solid lightgrey' }}
                  expandIcon={<ExpandMoreIcon />}
                >
                  <Box
                    display="flex"
                    alignItems="center"
                    flexDirection="row"
                    justifyContent="space-between"
                    width="100%"
                  >
                    <Typography sx={QUESTION_TITLE_SX} flex={1}>
                      {translate('what_happens_if_device_lost')}
                    </Typography>
                    <Button
                      variant="text"
                      color="primary"
                      size="small"
                      onClick={() =>
                        setTitleAndUrlVideoHelp(
                          translate('what_happens_if_device_lost'),
                          translate('what_happens_if_device_lost_text_video_url')
                        )
                      }
                    >
                      <SlideshowIcon />
                    </Button>
                  </Box>
                </AccordionSummary>
                <AccordionDetails sx={DETAILS_SX}>
                  <Typography>{translate('what_happens_if_device_lost_text')}</Typography>
                </AccordionDetails>
              </Accordion>

              <Accordion
                expanded={expanded2 === 'panel10'}
                onChange={handleChangeColomn2('panel10')}
                sx={{ display: visibleAccordion(translate('compatibility_eWatches')) }}
              >
                <AccordionSummary
                  sx={{ borderBottom: '1px solid lightgrey' }}
                  expandIcon={<ExpandMoreIcon />}
                >
                  <Box
                    display="flex"
                    alignItems="center"
                    flexDirection="row"
                    justifyContent="space-between"
                    width="100%"
                  >
                    <Typography sx={QUESTION_TITLE_SX} flex={1}>
                      {translate('compatibility_eWatches')}
                    </Typography>
                    <Button
                      variant="text"
                      color="primary"
                      size="small"
                      onClick={() =>
                        setTitleAndUrlVideoHelp(
                          translate('compatibility_eWatches'),
                          translate('are_esims_compatible_with_watches_video_url')
                        )
                      }
                    >
                      <SlideshowIcon />
                    </Button>
                  </Box>
                </AccordionSummary>
                <AccordionDetails sx={DETAILS_SX}>
                  {translate('compatibility_eWatches_text')}
                </AccordionDetails>
              </Accordion>

              <Accordion
                expanded={expanded2 === 'panel11'}
                onChange={handleChangeColomn2('panel11')}
                sx={{ display: visibleAccordion(translate('conection_internet_mode')) }}
              >
                <AccordionSummary
                  sx={{ borderBottom: '1px solid lightgrey' }}
                  expandIcon={<ExpandMoreIcon />}
                >
                  <Box
                    display="flex"
                    alignItems="center"
                    flexDirection="row"
                    justifyContent="space-between"
                    width="100%"
                  >
                    <Typography sx={QUESTION_TITLE_SX} flex={1}>
                      {translate('conection_internet_mode')}
                    </Typography>
                    <Button
                      variant="text"
                      color="primary"
                      size="small"
                      onClick={() =>
                        setTitleAndUrlVideoHelp(
                          translate('conection_internet_mode'),
                          translate('can_connect_via_esim_on_plane_or_boat_video_url')
                        )
                      }
                    >
                      <SlideshowIcon />
                    </Button>
                  </Box>
                </AccordionSummary>
                <AccordionDetails sx={DETAILS_SX}>
                  {translate('conection_internet_mode_text')}
                </AccordionDetails>
              </Accordion>

              <Accordion
                expanded={expanded2 === 'panel12'}
                onChange={handleChangeColomn2('panel12')}
                sx={{ display: visibleAccordion(translate('codeQR_not_funct')) }}
              >
                <AccordionSummary
                  sx={{ borderBottom: '1px solid lightgrey' }}
                  expandIcon={<ExpandMoreIcon />}
                >
                  <Typography sx={QUESTION_TITLE_SX}>{translate('codeQR_not_funct')}</Typography>
                </AccordionSummary>
                <AccordionDetails sx={DETAILS_SX}>
                  <Typography>{translate('codeQR_not_funct_text')}</Typography>
                  <Typography>
                    <strong>iPhone:</strong>
                  </Typography>
                  <Box px={1} py={0.5} mb={1}>
                    <Typography variant="body2">
                      <strong>1.</strong> {translate('codeQR_not_funct_iphone1')}
                    </Typography>
                    <Typography fontWeight="400" variant="body2" fontSize="13px">
                      {translate('codeQR_not_funct_iphone1_text')}
                    </Typography>
                    <Box px={2} py={0.5} mb={1}>
                      <Typography fontWeight="400" variant="body2" fontSize="13px">
                        <strong>•</strong> {translate('codeQR_not_funct_iphone1_a')}
                      </Typography>
                      <Typography fontWeight="400" variant="body2" fontSize="13px">
                        <strong>•</strong> {translate('codeQR_not_funct_iphone1_b')}
                      </Typography>
                    </Box>
                    <Typography variant="body2">
                      <strong>2.</strong> {translate('codeQR_not_funct_iphone2')}
                    </Typography>
                    <Typography variant="body2">
                      <strong>3.</strong> {translate('codeQR_not_funct_iphone3')}
                    </Typography>
                  </Box>
                  <Typography fontWeight="400" variant="body2" fontSize="13px">
                    <strong>{translate('codeQR_not_funct_note')}</strong>{' '}
                    {translate('codeQR_not_funct_note_text')}
                  </Typography>
                </AccordionDetails>
              </Accordion>

              <Accordion
                expanded={expanded2 === 'panel13'}
                onChange={handleChangeColomn2('panel13')}
                sx={{ display: visibleAccordion(translate('download_pdf.title')) }}
              >
                <AccordionSummary
                  sx={{ borderBottom: '1px solid lightgrey' }}
                  expandIcon={<ExpandMoreIcon />}
                >
                  <Typography sx={QUESTION_TITLE_SX}>{translate('download_pdf.title')}</Typography>
                </AccordionSummary>
                <AccordionDetails sx={DETAILS_SX}>
                  <Typography>{translate('download_pdf.content')}</Typography>
                  <a
                    href={`https://airtimeesimstorage.blob.core.windows.net/airtime-esim/help-${lang}.pdf`}
                    download="airtime-instructions-help.pdf"
                    target="_blank"
                  >
                    {translate('download_pdf.download_here')}
                  </a>
                </AccordionDetails>
              </Accordion>
              <Accordion
                expanded={expanded === "panel14"}
                onChange={handleChangeColomn1("panel14")}
                sx={{ display: visibleAccordion(translate("how_buy_esim_question")) }}
              >
                <AccordionSummary
                  sx={{ borderBottom: "1px solid lightgrey" }}
                  expandIcon={<ExpandMoreIcon />}
                >
                  <Box
                    display="flex"
                    alignItems="center"
                    flexDirection="row"
                    justifyContent="space-between"
                    width="100%"
                  >
                    <Typography sx={QUESTION_TITLE_SX} flex={1}>
                      {translate("how_buy_esim_question")}
                    </Typography>

                    <Button
                      variant="text"
                      color="primary"
                      size="small"
                      sx={{ px: 1, minWidth: "auto" }}
                      onClick={(e) => {
                        e.stopPropagation(); // evita que se expanda al clickear el botón
                        setTitleAndUrlVideoHelp(
                          translate("how_buy_esim_question"),
                          translate("how_buy_esim_video_url")
                        );
                      }}
                    >
                      <SlideshowIcon />
                    </Button>
                  </Box>
                </AccordionSummary>

                {/* VACÍO */}
                <AccordionDetails sx={{ p: 0 }} />
              </Accordion>

              <Accordion
                expanded={expanded === "panel15"}
                onChange={handleChangeColomn1("panel15")}
                sx={{ display: visibleAccordion(translate("how_buy_esim_iphone_question")) }}
              >
                <AccordionSummary
                  sx={{ borderBottom: "1px solid lightgrey" }}
                  expandIcon={<ExpandMoreIcon />}
                >
                  <Box
                    display="flex"
                    alignItems="center"
                    flexDirection="row"
                    justifyContent="space-between"
                    width="100%"
                  >
                    <Typography sx={QUESTION_TITLE_SX} flex={1}>
                      {translate("how_buy_esim_iphone_question")}
                    </Typography>

                    <Button
                      variant="text"
                      color="primary"
                      size="small"
                      sx={{ px: 1, minWidth: "auto" }}
                      onClick={(e) => {
                        e.stopPropagation();
                        setTitleAndUrlVideoHelp(
                          translate("how_buy_esim_iphone_question"),
                          translate("how_buy_esim_iphone_video_url")
                        );
                      }}
                    >
                      <SlideshowIcon />
                    </Button>
                  </Box>
                </AccordionSummary>

                {/* VACÍO */}
                <AccordionDetails sx={{ p: 0 }} />
              </Accordion>

              <Accordion
                expanded={expanded === "panel16"}
                onChange={handleChangeColomn1("panel16")}
                sx={{ display: visibleAccordion(translate("how_buy_esim_android_question")) }}
              >
                <AccordionSummary
                  sx={{ borderBottom: "1px solid lightgrey" }}
                  expandIcon={<ExpandMoreIcon />}
                >
                  <Box
                    display="flex"
                    alignItems="center"
                    flexDirection="row"
                    justifyContent="space-between"
                    width="100%"
                  >
                    <Typography sx={QUESTION_TITLE_SX} flex={1}>
                      {translate("how_buy_esim_android_question")}
                    </Typography>

                    <Button
                      variant="text"
                      color="primary"
                      size="small"
                      sx={{ px: 1, minWidth: "auto" }}
                      onClick={(e) => {
                        e.stopPropagation();
                        setTitleAndUrlVideoHelp(
                          translate("how_buy_esim_android_question"),
                          translate("how_buy_esim_android_video_url")
                        );
                      }}
                    >
                      <SlideshowIcon />
                    </Button>
                  </Box>
                </AccordionSummary>

                {/* VACÍO */}
                <AccordionDetails sx={{ p: 0 }} />
              </Accordion>
            </Grid>
          </Grid>
        </StyledHelp>
      </Container>
    </Layout>
  );
};

export default Index;
