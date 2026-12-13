import type { ComponentProps } from 'react';
import hljs from 'highlight.js/lib/core';
import bash from 'highlight.js/lib/languages/bash';
import ini from 'highlight.js/lib/languages/ini';
import json from 'highlight.js/lib/languages/json';
import nginx from 'highlight.js/lib/languages/nginx';
import rust from 'highlight.js/lib/languages/rust';
import typescript from 'highlight.js/lib/languages/typescript';
import yaml from 'highlight.js/lib/languages/yaml';

hljs.registerLanguage('bash', bash);
hljs.registerLanguage('toml', ini);
hljs.registerLanguage('json', json);
hljs.registerLanguage('nginx', nginx);
hljs.registerLanguage('rust', rust);
hljs.registerLanguage('typescript', typescript);
hljs.registerLanguage('yaml', yaml);

export default function HighlightedCode({ children, className, ...props }: ComponentProps<'code'>) {
  const language = className?.match(/\blanguage-([\w-]+)/)?.[1];
  if (!language || typeof children !== 'string' || !hljs.getLanguage(language)) {
    return <code {...props} className={className}>{children}</code>;
  }

  // highlight() escapes the source text before adding markup for tokens.
  const html = hljs.highlight(children, { language }).value;
  return <code {...props} className={`hljs ${className}`} dangerouslySetInnerHTML={{ __html: html }} />;
}
