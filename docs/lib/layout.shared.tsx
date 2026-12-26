import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared';
import { GraficosLogo } from '@/components/logo';
import { appName, gitConfig } from './shared';

export function baseOptions(): BaseLayoutProps {
  return {
    nav: {
      title: (
        <span className="flex items-center gap-2.5">
          <GraficosLogo className="h-4 w-auto text-lush-aqua dark:text-often-orange" />
          <span className="font-mono text-xs uppercase tracking-wider text-fd-muted-foreground">
            {appName}
          </span>
        </span>
      ),
    },
    githubUrl: `https://github.com/${gitConfig.user}/${gitConfig.repo}`,
  };
}
