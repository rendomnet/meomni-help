import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared';
import { brand } from './brand';

export function baseOptions(): BaseLayoutProps {
  return {
    nav: {
      title: (
        <>
          <img src={brand.base + brand.logo} alt="" width={24} height={24} />
          <span>{brand.title}</span>
        </>
      ),
    },
  };
}
