import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import App from './App';
import { SsrSeoContext, renderSeoHeadTags, type SsrSeoCollector } from './components/SeoHead';

export function render(url: string) {
  const collector: SsrSeoCollector = {};
  const html = renderToString(
    <SsrSeoContext.Provider value={collector}>
      <StaticRouter location={url}>
        <App />
      </StaticRouter>
    </SsrSeoContext.Provider>,
  );

  const headTags = collector.head ? renderSeoHeadTags(collector.head) : '';
  return { html, headTags };
}
