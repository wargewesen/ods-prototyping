import type { ReactNode } from 'react';
export interface OdsFooterLink { label: ReactNode; href?: string; disabled?: boolean }
export interface OdsFooterCategory { label: ReactNode; items: OdsFooterLink[] }
