import { useEffect, useState } from 'react';
import SettingsModal from '../../components/SettingsModal';
import Modal from '../../components/Modal';
import Avatar from '../../components/Avatar';
import Button from '../../components/Button';
import {
  Gear,
  PaperPlaneRight,
  EnvelopeSimpleIcon,
} from '@phosphor-icons/react/dist/ssr';
import useTheme from '../../components/theme';
import ChatList, { type Room } from '../../components/ChatList';
import { AtIcon } from '@phosphor-icons/react';
import ReceivedInvites from './ReceivedInvites';
import { useMutation } from '@tanstack/react-query';
import { sendInvite } from '../../api/invite.api';
import { useToast } from '../../components/toast';
import { useUser } from '../../hooks/useAuth';
import { socket } from '../../api/socket';
import ActiveChat from './ActiveChat';

export default function Home() {
  const [activeChat, setActiveChat] = useState<Room | null>(null);
  const { user } = useUser();
  const [visible, setVisible] = useState(false);
  const [settingsVisible, setSettingsVisible] = useState(false);
  const { theme, accent, setTheme, setAccent } = useTheme();
  const [receivedInvitesVisible, setReceivedInvitesVisible] = useState(false);
  const [inviteData, setInviteData] = useState({
    email: '',
    inviteMessage: '',
  });
  const { toast } = useToast();

  const sendInviteMutation = useMutation({
    mutationFn: sendInvite,
    onSuccess: (data) => {
      setInviteData({ email: '', inviteMessage: '' });
      toast({ type: 'info', msg: data.msg });
    },
    onError: (e) => {
      toast({ type: 'danger', msg: e.message });
    },
  });

  useEffect(() => {
    socket.auth = {
      ...socket.auth,
      userId: user.id,
    };

    socket.connect();

    return () => {
      socket.disconnect();
    };
  }, [user]);

  return (
    <main className="grid h-dvh grid-cols-[380px_minmax(0,1fr)] overflow-hidden max-[1100px]:grid-cols-[310px_minmax(0,1fr)] max-[700px]:grid-cols-[64px_minmax(0,1fr)]">
      <SettingsModal
        visible={settingsVisible}
        onClose={() => setSettingsVisible(false)}
        theme={theme}
        accent={accent}
        onAccentChange={setAccent}
        onThemeChange={setTheme}
      />
      <Modal
        label="Send an invite"
        visible={visible}
        onClose={() => setVisible(false)}
      >
        <h2 className="text-2xl font-medium tracking-tight">Send an invite</h2>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          Invite someone to join your conversations.
        </p>
        <form
          className="mt-8 flex flex-col gap-5"
          onSubmit={(e) => {
            e.preventDefault();
            sendInviteMutation.mutate({
              email: inviteData.email,
              inviteMessage:
                inviteData.inviteMessage.length > 0
                  ? inviteData.inviteMessage
                  : null,
            });
          }}
        >
          <label
            className="flex flex-col gap-2 text-sm font-medium"
            htmlFor="invite-email"
          >
            Email address
            <input
              value={inviteData.email}
              onChange={(e) =>
                setInviteData({ ...inviteData, email: e.target.value })
              }
              id="invite-email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="name@example.com"
              required
              className="w-full border border-border bg-panel px-4 py-3 text-sm text-foreground outline-none placeholder:text-muted focus:border-accent"
            />
          </label>
          <label
            className="flex flex-col gap-2 text-sm font-medium"
            htmlFor="invite-message"
          >
            Invite message
            <textarea
              value={inviteData.inviteMessage}
              onChange={(e) =>
                setInviteData({ ...inviteData, inviteMessage: e.target.value })
              }
              id="invite-message"
              name="message"
              rows={4}
              placeholder="Opionally add a note..."
              className="w-full resize-y border border-border bg-panel px-4 py-3 text-sm text-foreground outline-none placeholder:text-muted focus:border-accent"
            />
          </label>
          <Button
            disabled={sendInviteMutation.isPending}
            type="submit"
            text="Send invite"
            icon={PaperPlaneRight}
            className="mt-2 w-full bg-accent px-6 text-sm font-medium text-on-accent hover:bg-accent-hover hover:text-on-accent disabled:cursor-not-allowed disabled:opacity-50"
          />
        </form>
      </Modal>

      <ReceivedInvites
        visible={receivedInvitesVisible}
        onClose={() => setReceivedInvitesVisible(false)}
      />

      <section
        className="grid grid-cols-[64px_minmax(0,1fr)] grid-rows-[92px_minmax(0,1fr)] border-r border-border max-[1100px]:grid-cols-[52px_minmax(0,1fr)] max-[700px]:grid-cols-[64px] max-[700px]:grid-rows-[76px_minmax(0,1fr)]"
        aria-label="Conversations"
      >
        <header className="col-span-full flex items-center border-b border-border">
          <div
            className="flex h-full w-16 flex-col items-center justify-center gap-1 border-r border-border max-[1100px]:w-[52px] max-[700px]:w-16 max-[700px]:border-0"
            aria-hidden="true"
          >
            <span className="h-[5px] w-[22px] -skew-y-[15deg] bg-secondary" />
            <span className="h-[5px] w-[22px] -skew-y-[15deg] bg-tertiary" />
            <span className="h-[5px] w-[22px] -skew-y-[15deg] bg-accent" />
          </div>
          <div className="pl-[26px] text-2xl font-semibold tracking-tight max-[1100px]:pl-5 max-[700px]:hidden">
            sttacked
            <span className="ml-[5px] inline-block align-top font-mono text-xs leading-7 text-muted">
              ®
            </span>
          </div>
        </header>
        <aside
          className="flex flex-col items-center border-r border-border bg-rail max-[700px]:border-0"
          aria-label="Account controls"
        >
          <div className="py-6">
            <Avatar size="sm" />
          </div>
          <span
            className="mt-auto mb-7 rotate-180 font-mono text-xs leading-normal tracking-widest text-muted [writing-mode:vertical-rl]"
            aria-hidden="true"
          >
            A SPACE TO CONNECT
          </span>
          <div className="w-full">
            <Button
              onClick={() => setVisible(true)}
              icon={AtIcon}
              className="h-16 w-full border-t border-border text-muted"
              aria-label="Send an invite"
              title="Send an invite"
            />
            <Button
              className="h-16 w-full border-t border-border text-muted"
              icon={EnvelopeSimpleIcon}
              onClick={() => setReceivedInvitesVisible(true)}
              aria-label="Received invites"
              title="Received invites"
            />
            <Button
              className="h-16 w-full border-t border-border text-muted"
              icon={Gear}
              onClick={() => setSettingsVisible(true)}
              aria-label="Settings"
              title="Settings"
            />
          </div>
        </aside>
        <ChatList activeChat={activeChat} setActiveChat={setActiveChat} />
      </section>

      <section
        className="grid min-h-0 min-w-0 grid-rows-[92px_minmax(0,1fr)_88px] max-[700px]:grid-rows-[76px_minmax(0,1fr)_76px]"
        aria-label="Conversation with Tejas Jagtap"
      >
        {!activeChat && (
          <p className="text-muted px-3 py-2 h-screen flex justify-center items-center">Keep talking...</p>
        )}
        {activeChat && <ActiveChat room={activeChat} setActiveChat={setActiveChat}/>}
      </section>
    </main>
  );
}
