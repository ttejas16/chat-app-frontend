import {
  ArrowUpRight,
  ImageIcon,
  PaperPlaneRight,
} from '@phosphor-icons/react/dist/ssr';
import Avatar from '../../components/Avatar';
import type { Room } from '../../components/ChatList';
import MessageBubble from '../../components/MessageBubble';
import Button from '../../components/Button';
import { useCallback, useEffect, useRef, useState } from 'react';
import { socket } from '../../api/socket';
import { useUser } from '../../hooks/useAuth';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { getMessages } from '../../api/room.api';
import { XIcon } from '@phosphor-icons/react';

export type Message = {
  content: string;
  userId: string;
  roomId: string;
  userName: string;
};

export default function ActiveChat({
  room,
  setActiveChat,
}: {
  room: Room;
  setActiveChat: React.Dispatch<React.SetStateAction<Room | null>>;
}) {
  const { user } = useUser();
  const [message, setMessage] = useState('');
  const anchorRef = useRef<HTMLDivElement | null>(null);

  const queryClient = useQueryClient();
  const { isLoading, data } = useQuery({
    queryFn: async () => {
      const result = await getMessages(room.id);
      return result.messages;
    },
    queryKey: ['messages', room.id],
    refetchOnWindowFocus: false,
  });
  const messages: Message[] = data ?? [];

  const messageEventHandler = useCallback(
    (msg: Message) => {
      const key = ['messages', room.id];
      queryClient.setQueryData<Message[]>(key, (old = []) => {
        return [
          ...old,
          {
            content: msg.content,
            userId: msg.userId,
            roomId: msg.roomId,
            userName: msg.userName,
          },
        ];
      });
    },
    [queryClient, room],
  );

  useEffect(() => {
    if (!anchorRef.current || isLoading) return;

    // if (messages[messages.length - 1]?.userId !== user.id) return;

    anchorRef.current.scrollIntoView({ behavior: 'instant' });
  }, [messages.length, isLoading, user]);

  useEffect(() => {
    socket.emit('join-room', room.id);

    socket.on('message', messageEventHandler);

    return () => {
      socket.emit('leave-room', room.id);
      socket.removeListener('message', messageEventHandler);
    };
  }, [room, messageEventHandler]);

  return (
    <>
      <header className="flex items-center gap-[15px] border-b border-border px-9 max-[1100px]:px-6 max-[700px]:gap-3 max-[700px]:px-4">
        <Avatar size="lg" />
        <div>
          <h2 className="mb-[7px] text-base font-semibold tracking-tight">
            {room.roomName}
          </h2>
          <p className="text-sm text-muted">Doing good...</p>
        </div>
        <span className="ml-auto flex items-center gap-4 font-mono text-xs leading-normal tracking-wide text-muted max-[1100px]:hidden">
          <Button onClick={() => setActiveChat(null)} icon={XIcon} title="close chat" />
        </span>
      </header>
      <div
        className="flex flex-col gap-[27px] overflow-y-auto px-11 pt-7 pb-10 min-[1600px]:px-[7%] max-[1100px]:p-6 max-[700px]:gap-[22px] max-[700px]:px-4 max-[700px]:py-[22px]"
        aria-label="Messages"
      >
        <div className="mb-[5px] flex justify-between gap-4 border-b border-border pb-5 font-mono text-xs leading-normal tracking-wide text-muted">
          <span>TEJAS JAGTAP / YOU</span>
          <span className="max-[700px]:hidden">CONVERSATION</span>
        </div>
        {isLoading && <p className="px-3 py-2">Loading...</p>}
        {!isLoading &&
          messages.map((m, i) => (
            <MessageBubble
              key={i}
              message={m}
              alignment={m.userId === user.id ? 'right' : 'left'}
            />
          ))}
        <div ref={anchorRef}></div>
      </div>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (message.trim().length < 0) return;

          socket.emit('message', {
            content: message,
            userId: user.id,
            roomId: room.id,
            userName: user.name,
          });
          setMessage('');
        }}
        className="flex items-stretch gap-3 border-t border-border bg-panel py-[17px] pr-6 pl-9 max-[700px]:gap-0.5 max-[700px]:px-2.5 max-[700px]:py-3"
      >
        <input
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          type="text"
          aria-label="Message"
          placeholder="Send a message..."
          className="min-w-0 flex-1 border-0 bg-transparent px-2 py-0 text-sm text-foreground outline-none placeholder:text-muted max-[700px]:pl-1"
        />
        <Button
          icon={ImageIcon}
          className="w-[52px] text-secondary max-[700px]:min-w-[38px] max-[700px]:w-[38px] max-[700px]:p-[9px]"
          aria-label="Attach an image"
          title="Attach an image"
        />
        <Button
          type="submit"
          icon={PaperPlaneRight}
          className="w-[54px] bg-accent text-on-accent hover:bg-accent-hover hover:text-on-accent max-[700px]:min-w-[38px] max-[700px]:w-[38px] max-[700px]:p-[9px]"
          aria-label="Send message"
          title="Send message"
        />
      </form>
    </>
  );
}
