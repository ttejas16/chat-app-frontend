import { cn } from '../utils';

type Size = 'sm' | 'lg';

function Avatar({ size, className }: { size: Size; className?: string }) {
  return (
    <img
      draggable={false}
      src="/test_pfp.png"
      alt=""
      className={cn(
        'block shrink-0 border border-strong object-cover',
        size === 'sm' ? 'size-[30px]' : 'size-[42px]',
        className,
      )}
    />
  );
}

export default Avatar;
