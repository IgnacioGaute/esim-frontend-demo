/* eslint-disable react/no-unescaped-entities */
'use client';
import { Layout } from '~/components';
import { useTranslateSite } from '~/hooks';
import { StyledTerms } from './styles';

const Index: React.FC<any> = ({ params: { locale } }) => {
  const { translate } = useTranslateSite('terms_and_conditions');

  return (
    <Layout>
      <StyledTerms>
        <h1 className="header-text">{translate('title')}</h1>
        <div className="terms-container">
          <h3>
            1. <strong>{translate('1.title')}</strong>
          </h3>
          <p>{translate('1.content')}</p>
          <p>
            {translate('1.content_one')}{' '}
            <a href="http://www.airtimetech.global">http://www.airtimetech.global</a>
          </p>
          <p>{translate('1.content_two')}</p>

          <h3>
            2. <strong>{translate('2.title')}</strong>
          </h3>

          <h3>
            2.1. <strong>{translate('2.subsections.1.title')}</strong>
          </h3>
          <p>
            {translate('2.subsections.1.content_one')}
            <a href="http://www.airtimetech.global">http://www.airtimetech.global</a>
            {translate('2.subsections.1.content_two')}
          </p>
          <p>
            {translate('2.subsections.1.content_three')} (
            <a href="https://paypal.com">https://paypal.com</a>){' '}
            {translate('2.subsections.1.content_four')} (
            <a href="https://stripe.com">https://stripe.com</a>){' '}
            {translate('2.subsections.1.content_five')}
          </p>

          <h3>
            2.2. <strong>{translate('2.subsections.2.title')}</strong>
          </h3>
          {/* FIX: content_one -> content */}
          <p>{translate('2.subsections.2.content')}</p>
          <p>
            {translate('2.subsections.2.content_two')}{' '}
            <a href="http://www.airtimetech.global">http://www.airtimetech.global</a>{' '}
            {translate('2.subsections.2.content_three')}
          </p>

          <h3>
            2.3. <strong>{translate('2.subsections.3.title')}</strong>
          </h3>
          <p>{translate('2.subsections.3.content')}</p>

          <h3>
            2.4. <strong>{translate('2.subsections.4.title')}</strong>
          </h3>
          <p>{translate('2.subsections.4.content_one')}</p>
          <p>{translate('2.subsections.4.content_two')}</p>
          <p>{translate('2.subsections.4.content_three')}</p>

          <h3>
            2.5. <strong>{translate('2.subsections.5.title')}</strong>
          </h3>
          <p>{translate('2.subsections.5.content_one')}</p>
          <p>{translate('2.subsections.5.content_two')}</p>
          <p>{translate('2.subsections.5.content_three')}</p>

          <h3>3. {translate('3.title')}</h3>
          <p>
            {translate('3.content_one')}{' '}
            <a href="https://www.airtimetech.global">https://www.airtimetech.global</a>{' '}
            {translate('3.content_two')}
          </p>
          <p>{translate('3.content_three')}</p>

          <h3>4. {translate('4.title')}</h3>
          <h3>4.1. {translate('4.subsections.1.title')}</h3>
          <p>{translate('4.subsections.1.content_one')}</p>
          <p>
            {translate('4.subsections.1.content_two')} (
            <a href="https://paypal.com">https://paypal.com</a>){' '}
            {translate('4.subsections.1.content_three')} (
            <a href="https://stripe.com">https://stripe.com</a>).
          </p>

          <h3>4.2. {translate('4.subsections.2.title')}</h3>
          <p>4.2.1. {translate('4.subsections.2.content')}</p>

          <h3>5. {translate('5.title')}</h3>
          <p>
            {translate('5.content_one')}{' '}
            <a href="https://www.airtimetech.global">https://www.airtimetech.global</a>{' '}
            {translate('5.content_two')}
          </p>

          <h3>6. {translate('6.title')}</h3>
          <p>{translate('6.content')}</p>

          <p>
            <strong>6.1. {translate('6.subsections.1.title')}</strong>
          </p>

          <h3>6.1.1. {translate('6.subsections.1-1.title')}</h3>
          <p>6.1.2. {translate('6.subsections.1-1.content')}</p>
          <p>6.1.3. {translate('6.subsections.1-2.content')}</p>
          <p>
            6.1.4. {translate('6.subsections.1-3.title')}: {translate('6.subsections.1-3.content')}
          </p>
          <p>
            6.1.5. {translate('6.subsections.1-4.title')}: {translate('6.subsections.1-4.content')}
          </p>
          <p>
            6.1.6. {translate('6.subsections.1-5.title')}: {translate('6.subsections.1-5.content')}
          </p>
          <p>
            6.1.7. {translate('6.subsections.1-6.title')}: {translate('6.subsections.1-6.content')}
          </p>
          <p>
            6.1.8. {translate('6.subsections.1-7.title')}: {translate('6.subsections.1-7.content')}
          </p>
          <p>
            6.1.9. {translate('6.subsections.1-8.title')}: {translate('6.subsections.1-8.content')}
          </p>
          <p>
            6.1.10. {translate('6.subsections.1-9.title')}: {translate('6.subsections.1-9.content')}
          </p>
          <p>
            6.1.11. {translate('6.subsections.1-10.title')}:{' '}
            {translate('6.subsections.1-10.content')}
          </p>

          <h3>{translate('6.subsections.1-11.title')}</h3>
          <p>6.1.12.1. {translate('6.subsections.1-11.content_one')}</p>
          <p>6.1.12.2. {translate('6.subsections.1-11.content_two')}</p>
          <p>6.1.12.3. {translate('6.subsections.1-11.content_three')}</p>
          <p>6.1.12.4. {translate('6.subsections.1-11.content_four')}</p>
          <p>6.1.12.5. {translate('6.subsections.1-11.content_five')}</p>
          <p>6.1.12.6. {translate('6.subsections.1-11.content_six')}</p>
          <p>6.1.12.7. {translate('6.subsections.1-11.content_seven')}</p>
          <p>6.1.12.8. {translate('6.subsections.1-11.content_eight')}</p>

          <h3>{translate('6.subsections.1-12.title')}</h3>
          <p>{translate('6.subsections.1-12.content_one')}</p>
          <p>{translate('6.subsections.1-12.content_two')}</p>
          <p>{translate('6.subsections.1-12.content_three')}</p>
          <p>{translate('6.subsections.1-12.content_four')}</p>
          <p>{translate('6.subsections.1-12.content_five')}</p>
          <p>{translate('6.subsections.1-12.content_six')}</p>

          <h3>6.2. {translate('6.subsections.1-12.content_seven')}</h3>
          <p>{translate('6.subsections.1-12.content_eight')}</p>

          <h3>7. {translate('7.title')}</h3>
          <p>{translate('7.content')}</p>
        </div>
      </StyledTerms>
    </Layout>
  );
};

export default Index;
