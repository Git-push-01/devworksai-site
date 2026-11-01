import { cn } from './cn';

const buttonBase =
  'group inline-flex items-center gap-2 border text-[0.9375rem] font-medium transition-colors duration-200 focus-visible:outline-offset-4';

const buttonSizes = { md: 'px-6 py-3.5', sm: 'px-5 py-2.5' };

const buttonVariants = {
  solid: 'border-ink bg-ink text-paper hover:border-accent hover:bg-accent hover:text-accent-ink',
  outline: 'border-ink/30 text-ink hover:border-ink hover:bg-ink hover:text-paper',
};

export type ButtonVariant = keyof typeof buttonVariants;

/** Button look shared by links and real <button>s. */
export function buttonClass(
  variant: ButtonVariant = 'solid',
  size: keyof typeof buttonSizes = 'md',
  className?: string,
) {
  return cn(buttonBase, buttonVariants[variant], buttonSizes[size], className);
}
