import NextLink from 'next/link';
import type { ComponentProps } from 'react';
import { uiCopy } from '@/lib/copy';
import { cx } from './cx';
export function Link({external,children,className,...props}: ComponentProps<typeof NextLink> & {external?:boolean}) { return <NextLink {...props} className={cx('inline-flex min-h-tap items-center text-accent underline underline-offset-4',className)} target={external?'_blank':props.target} rel={external?'noopener noreferrer':props.rel}>{children}{external && <span className="sr-only">{uiCopy.newWindow}</span>}</NextLink>; }
