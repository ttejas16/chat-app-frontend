import { DotsThreeVertical } from '@phosphor-icons/react';
import { cn } from '../utils';
import Avatar from './Avatar';
import Button from './Button';
import type { Room } from './ChatList';

function ChatRow({ active = false, room, onClick }: { active?: boolean; room: Room, onClick: () => void }) {
  return (
    <div
      onClick={onClick}
      className={cn(
        'relative cursor-pointer select-none flex min-h-[94px] items-center gap-[13px] border-t border-border py-[18px] pr-3 pl-[23px] transition-colors duration-150 last:border-b hover:bg-hover motion-reduce:transition-none max-[1100px]:gap-2.5 max-[1100px]:pl-4',
        active &&
          'bg-selected before:absolute before:inset-y-0 before:left-0 before:w-[3px] before:bg-accent before:content-[""]',
      )}
      aria-current={active ? 'true' : undefined}
    >
      <Avatar size="lg" className="max-[1100px]:size-[34px] select-none" />
      <div className="flex min-w-0 flex-1 flex-col gap-2">
        <span className={cn('text-sm font-semibold', active && 'text-accent')}>
          {room.roomName || "NULL"}
        </span>
        <span className="truncate text-sm text-muted">{room.lastMessage?.content || ''}</span>
      </div>
      <Button
        icon={DotsThreeVertical}
        className="min-w-7 p-1 text-muted"
        aria-label="Conversation options for Tejas Jagtap"
        // iconProps={{ size: 25 }}
      />
    </div>
  );
}

export default ChatRow;
