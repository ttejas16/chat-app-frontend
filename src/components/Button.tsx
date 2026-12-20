import type { Icon, IconProps } from '@phosphor-icons/react';
import type { ButtonHTMLAttributes } from 'react';
import { cn } from '../utils';

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  icon?: Icon;
  iconProps?: IconProps;
  text?: string;
  setBorder?: boolean;
};

function Button({
  icon: Icon,
  iconProps = {},
  text = '',
  setBorder,
  className,
  type = 'button',
  ...other
}: Props) {
  return (
    <button
      type={type}
      className={cn(
        'inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center gap-2 bg-transparent p-3 text-inherit transition-colors duration-150 hover:bg-hover hover:text-accent motion-reduce:transition-none',
        setBorder && 'border border-border',
        className,
      )}
      {...other}
    >
      {Icon && <Icon size={20} aria-hidden="true" {...iconProps} />}
      {text}
    </button>
  );
}

export default Button;
