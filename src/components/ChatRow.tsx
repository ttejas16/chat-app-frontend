import { DotsThreeVertical } from '@phosphor-icons/react';
import { cn } from '../utils';
import Avatar from './Avatar';
import Button from './Button';

function ChatRow({ active = false }: { active?: boolean }) {
  return (
    <div
      className={cn(
        'relative flex min-h-[94px] items-center gap-[13px] border-t border-border py-[18px] pr-3 pl-[23px] transition-colors duration-150 last:border-b hover:bg-hover motion-reduce:transition-none max-[1100px]:gap-2.5 max-[1100px]:pl-4',
        active &&
          'bg-selected before:absolute before:inset-y-0 before:left-0 before:w-[3px] before:bg-accent before:content-[""]',
      )}
      aria-current={active ? 'true' : undefined}
    >
      <Avatar size="lg" className="max-[1100px]:size-[34px]" />
      <div className="flex min-w-0 flex-1 flex-col gap-2">
        <span className={cn('text-sm font-semibold', active && 'text-accent')}>
          Tejas Jagtap
        </span>
        <span className="truncate text-sm text-muted">Hello! whats up..?</span>
      </div>
      <Button
        icon={DotsThreeVertical}
        className="min-w-7 p-1 text-muted"
        aria-label="Conversation options for Tejas Jagtap"
        iconProps={{ size: 17 }}
      />
    </div>
  );
}

export default ChatRow;
