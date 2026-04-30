'use client';
import { Layout } from '~/components';
import { useTranslateSite } from '~/hooks';
import { StyledPrivacy } from './styles';

const TermsOfServicePage = () => {
  const { translate } = useTranslateSite('terms_of_service');

  return (
    <Layout>
      <StyledPrivacy>
        <h1>{translate('title')}</h1>
        <section>
          <h2>{translate('introduction')}</h2>
        </section>
        <section>
          <h2>{translate('definitions.title')}</h2>
          <p>{translate('definitions.account_holder')}</p>
          <ul>
            <li>
              <p>{translate('definitions.esim')}</p>
            </li>
            <li>
              <p>{translate('definitions.sim')}</p>
            </li>
            <li>
              <p>{translate('definitions.app')}</p>
            </li>
            <li>
              <p>{translate('definitions.products')}</p>
            </li>
            <li>
              <p>{translate('definitions.intellectual_property')}</p>
            </li>
            <li>
              <p>{translate('definitions.hotspot')}</p>
            </li>
            <li>
              <p>{translate('definitions.operator')}</p>
            </li>
            <li>
              <p>{translate('definitions.services')}</p>
            </li>
            <li>
              <p>{translate('definitions.top_up')}</p>
            </li>
          </ul>
        </section>
        <section>
          <h2>{translate('service_description.title')}</h2>
          <p>{translate('service_description.overview')}</p>
          <p>{translate('service_description.age_restriction')}</p>
          <p>{translate('service_description.account_requirement')}</p>
          <p>{translate('service_description.data_requirement')}</p>
          <p>{translate('service_description.non_returnable')}</p>
          <p>{translate('service_description.responsibility')}</p>
          <p>{translate('service_description.non_transferable')}</p>
          <p>{translate('service_description.data_usage_only')}</p>
          <p>{translate('service_description.device_requirement')}</p>
          <p>{translate('service_description.data_plan')}</p>
          <p>{translate('service_description.inactive_accounts')}</p>
        </section>
        <section>
          <h2>{translate('online_purchase_or_top_up.title')}</h2>
          <p>{translate('online_purchase_or_top_up.authorization')}</p>
          <p>{translate('online_purchase_or_top_up.currency')}</p>
        </section>
        <section>
          <h2>{translate('no_warranties.title')}</h2>
          <p>{translate('no_warranties.disclaimer')}</p>
          <p>{translate('no_warranties.high_risk_activities')}</p>
        </section>
        <section>
          <h2>{translate('limitations_of_liability.title')}</h2>
          <p>{translate('limitations_of_liability.general')}</p>
          <p>{translate('limitations_of_liability.general2')}</p>
          <p>{translate('limitations_of_liability.general3')}</p>
          <p>{translate('limitations_of_liability.general4')}</p>
        </section>
        <section>
          <h2>{translate('general_conditions.title')}</h2>
          <p>{translate('general_conditions.modification')}</p>
          <p>{translate('general_conditions.entire_agreement')}</p>
          <p>{translate('general_conditions.no_waiver')}</p>
        </section>
        <section>
          <h2>{translate('consent_account_holder.title')}</h2>
          <p>{translate('consent_account_holder.content')}</p>
          <p>{translate('consent_account_holder.content2')}</p>
          <p>{translate('consent_account_holder.content3')}</p>
          <p>{translate('consent_account_holder.content4')}</p>
          <p>{translate('consent_account_holder.content5')}</p>
          <p>{translate('consent_account_holder.content6')}</p>
        </section>
        <section>
          <h2>{translate('termination.title')}</h2>
          <p>{translate('termination.content')}</p>
          <p>{translate('termination.content2')}</p>
          <p>{translate('termination.content3')}</p>
          <p>{translate('termination.content4')}</p>
          <p>{translate('termination.content5')}</p>
          <p>{translate('termination.content6')}</p>
        </section>
        <section>
          <h2>{translate('force_majeure.title')}</h2>
          <p>{translate('force_majeure.content_1')}</p>
          <p>{translate('force_majeure.content_2')}</p>
        </section>

        <section>
          <h2>{translate('fair_use_policy.title')}</h2>
          <p>{translate('fair_use_policy.content_1')}</p>
          <p>{translate('fair_use_policy.content_2')}</p>
          <p>{translate('fair_use_policy.content_3')}</p>
          <p>{translate('fair_use_policy.content_4')}</p>
        </section>

        <section>
          <h2>{translate('jurisdiction_and_arbitration.title')}</h2>
          <p>{translate('jurisdiction_and_arbitration.content_1')}</p>
          <p>{translate('jurisdiction_and_arbitration.content_2')}</p>
          <p>{translate('jurisdiction_and_arbitration.content_3')}</p>
        </section>

        <section>
          <h2>{translate('ownership.title')}</h2>
          <p>{translate('ownership.content_1')}</p>
          <p>{translate('ownership.content_2')}</p>
          <p>{translate('ownership.content_3')}</p>
          <p>{translate('ownership.content_4')}</p>
        </section>

        <section>
          <h2>{translate('privacy_policy_and_terms_of_use.title')}</h2>
          <p>{translate('privacy_policy_and_terms_of_use.content_1')}</p>
          <p>{translate('privacy_policy_and_terms_of_use.content_2')}</p>
        </section>

        <section>
          <h2>{translate('airtime_connect_trial_plan.title')}</h2>
          <p>{translate('airtime_connect_trial_plan.content_1')}</p>
          <p>{translate('airtime_connect_trial_plan.content_2')}</p>
          <p>{translate('airtime_connect_trial_plan.content_3')}</p>
          <p>{translate('airtime_connect_trial_plan.content_4')}</p>
          <p>{translate('airtime_connect_trial_plan.content_5')}</p>
        </section>

        <section>
          <h2>{translate('unlimited_data_plans.title')}</h2>
          <p>{translate('unlimited_data_plans.content_1')}</p>
          <p>{translate('unlimited_data_plans.content_2')}</p>
          <p>{translate('unlimited_data_plans.content_3')}</p>
          <p>{translate('unlimited_data_plans.content_4')}</p>
          <p>{translate('unlimited_data_plans.content_5')}</p>
          <p>{translate('unlimited_data_plans.content_6')}</p>
          <p>{translate('unlimited_data_plans.content_7')}</p>
          <p>{translate('unlimited_data_plans.content_8')}</p>
          <p>{translate('unlimited_data_plans.content_9')}</p>
          <p>{translate('unlimited_data_plans.content_10')}</p>
          <p>{translate('unlimited_data_plans.content_11')}</p>
          <p>{translate('unlimited_data_plans.content_12')}</p>
          <p>{translate('unlimited_data_plans.content_13')}</p>
        </section>
      </StyledPrivacy>
    </Layout>
  );
};

export default TermsOfServicePage;
