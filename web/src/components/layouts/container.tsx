import type { ReactNode } from "react";
interface ContainerProps {
  children: ReactNode;
  className?: string;
}

interface PageContainerProps extends ContainerProps {
  /**
   * ページの先頭に置くときに指定する。スマホ幅では固定ヘッダーが本文に重なるため、
   * その分の上余白を付ける（md以上は MainLayout が余白を確保している）。
   */
  clearHeader?: boolean;
}

export function Container({
  children,
  className = "",
  clearHeader = false,
}: PageContainerProps) {
  return (
    <div
      className={`max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 ${className} ${clearHeader ? "max-md:pt-24" : ""}`}
    >
      {children}
    </div>
  );
}

/** カードを2〜3列で並べるページ用。`isWidePage` に該当するページで使う */
export function WideContainer({ children, className = "" }: ContainerProps) {
  return (
    <div className={`max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 ${className}`}>
      {children}
    </div>
  );
}
