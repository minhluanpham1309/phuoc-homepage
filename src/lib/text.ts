import MarkdownIt from 'markdown-it';

const md = new MarkdownIt({ html: true, typographer: true });

export const markdown = (text?: string | null) => md.render(text ?? '');
export const markdownInline = (text?: string | null) => md.renderInline((text ?? '').trim());

/** Nhúng JSON vào thẻ <script> mà không làm đóng thẻ sớm. */
export const jsonForScript = (value: unknown) => JSON.stringify(value).replace(/</g, '\\u003c');
