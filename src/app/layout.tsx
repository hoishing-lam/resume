import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: '林海晟 | 高级前端工程师 · AI Agent 平台',
  description:
    '林海晟的个人简历：高级前端工程师，专注企业级 AI Agent 平台、流式会话与生成式 UI'
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html>
      <body>{children}</body>
    </html>
  );
}
