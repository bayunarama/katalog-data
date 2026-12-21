import { type ClassValue, clsx } from 'clsx'
import { extendTailwindMerge } from 'tailwind-merge'

const twMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      'font-size': [
        {
          text: [
            'display-lg', 'display-md', 'display-sm',
            'heading-lg', 'heading-md', 'heading-sm',
            'body-lg', 'body-md', 'body-sm',
            'label-lg', 'label-md', 'label-sm',
            'caption',
          ],
        },
      ],
      'text-color': [
        {
          text: [
            'font-primary', 'font-secondary', 'font-tertiary',
            'font-placeholder', 'font-disabled', 'font-on-accent', 'font-on-dark',
            'primary', 'primary-bold',
            'secondary', 'secondary-bold',
            'error', 'error-bold',
            'success', 'warning', 'info',
            'foreground', 'muted-foreground',
            'accent-foreground', 'destructive', 'destructive-foreground',
            'popover-foreground', 'primary-foreground',
            'sidebar-foreground', 'sidebar-accent-foreground',
          ],
        },
      ],
    },
  },
})

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
