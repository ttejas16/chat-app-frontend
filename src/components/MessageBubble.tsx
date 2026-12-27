import type { Message } from '../features/home/ActiveChat';
import { cn } from '../utils';

type Props = { alignment: 'left' | 'right'; message: Message };

function MessageBubble({ message, alignment }: Props) {
  return (
    <div
      className={cn(
        'flex w-fit max-w-[min(76%,560px)] flex-col gap-[9px] max-[1100px]:max-w-[88%] max-[700px]:max-w-[95%]',
        alignment === 'left' ? 'self-start' : 'self-end',
      )}
    >
      <span
        className={cn(
          'font-mono text-xs leading-normal tracking-wider',
          alignment === 'left' ? 'text-secondary' : 'self-end text-accent',
        )}
      >
        {alignment === 'left' ? message.userName : 'YOU'}
      </span>
      <div
        className={cn(
          'border px-5 py-[18px] text-sm leading-relaxed [overflow-wrap:anywhere] max-[700px]:px-[14px] max-[700px]:py-[13px]',
          alignment === 'left'
            ? 'border-border bg-panel text-foreground'
            : 'border-accent bg-selected text-foreground',
        )}
      >
        {message.content}
      </div>
    </div>
  );
}

export default MessageBubble;
