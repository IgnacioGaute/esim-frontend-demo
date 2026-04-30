import parser from 'html-react-parser';

const HtmlParser = ({ html }: { html: string }) => {
  return <div>{parser(html)}</div>;
};

export default HtmlParser;
