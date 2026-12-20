import { ArrowUpRight } from '@phosphor-icons/react/dist/ssr';
import ChatRow from './ChatRow';
import { useRooms } from '../hooks/useRooms';
import Skeleton from './Skeleton';

export default function ChatList() {
  const { data, isLoading } = useRooms();
  console.log(data);
  return (
    <>
      {isLoading ? (
        <Skeleton length={5}/>
      ) : (
        <>
          <div className="flex min-h-0 min-w-0 flex-col max-[700px]:hidden">
            <div className="flex items-center justify-between px-6 pt-[27px] pb-[23px]">
              <h1 className="text-base font-semibold tracking-tight">
                Messages
              </h1>
              <span className="font-mono text-sm leading-normal text-muted">
                06
              </span>
            </div>
            <div className="overflow-y-auto">
              {Array.from({ length: 6 }, (_, i) => (
                <ChatRow key={i} active={i === 0} />
              ))}
            </div>
            <div className="mt-auto flex items-center justify-between gap-2 p-6 font-mono text-xs leading-normal tracking-wide text-muted max-[1100px]:px-4 max-[1100px]:py-5">
              <span>STAY IN THE CONVERSATION.</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </div>
          </div>
        </>
      )}
    </>
  );
}
