import type { ReactNode } from 'react';
import { CircleAlert, CircleCheck, CircleX, Info, Lightbulb, TriangleAlert } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

// Fumadocs' <Callout> API, drawn with shadcn's default Alert.
const icons = {
  info: Info,
  note: Info,
  warn: TriangleAlert,
  warning: TriangleAlert,
  error: CircleX,
  success: CircleCheck,
  idea: Lightbulb,
} as const;

export function Callout({
  type = 'info',
  title,
  icon,
  children,
}: {
  type?: keyof typeof icons;
  title?: ReactNode;
  icon?: ReactNode;
  children?: ReactNode;
}) {
  const Icon = icons[type] ?? CircleAlert;
  return (
    <Alert variant={type === 'error' ? 'destructive' : 'default'} className="not-prose my-6">
      {icon ?? <Icon />}
      {title && <AlertTitle>{title}</AlertTitle>}
      {children && (
        <AlertDescription className="[&_p:not(:last-child)]:mb-2 [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-0.5 [&_ul_ul]:mt-0.5">
          {children}
        </AlertDescription>
      )}
    </Alert>
  );
}
