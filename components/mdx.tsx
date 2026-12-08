import defaultMdxComponents from 'fumadocs-ui/mdx';
import type { MDXComponents } from 'mdx/types';
import { Step, Steps } from 'fumadocs-ui/components/steps';
import { Tab, Tabs } from 'fumadocs-ui/components/tabs';
import { Brand, Logo } from '@/components/brands';
import { Callout } from '@/components/callout';
import { HelpHome } from '@/components/help-home';
import { Split, State, States } from '@/components/layout';
import { Screenshot } from '@/components/screenshot';

export function getMDXComponents(components?: MDXComponents) {
  return {
    ...defaultMdxComponents,
    Brand,
    Callout,
    HelpHome,
    Logo,
    Split,
    State,
    States,
    Screenshot,
    Step,
    Steps,
    Tab,
    Tabs,
    ...components,
  } satisfies MDXComponents;
}

export const useMDXComponents = getMDXComponents;

declare global {
  type MDXProvidedComponents = ReturnType<typeof getMDXComponents>;
}
