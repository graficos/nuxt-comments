'use client';
import dynamic from 'next/dynamic';
import type { ReactNode } from 'react';
import { RootProvider } from 'fumadocs-ui/provider/next';
import type { SharedProps } from 'fumadocs-ui/contexts/search';

const SearchDialog = dynamic(() => import('@/components/search'), { ssr: false });

// Only fetch the search dialog chunk the first time it is opened.
function DeferredSearchDialog(props: SharedProps) {
  if (!props.open) return null;
  return <SearchDialog {...props} />;
}

export function Provider({ children }: { children: ReactNode }) {
  return <RootProvider search={{ SearchDialog: DeferredSearchDialog }}>{children}</RootProvider>;
}
