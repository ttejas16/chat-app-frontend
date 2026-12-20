import { useState } from 'react';
import SettingsModal from '../../components/SettingsModal';
import Modal from '../../components/Modal';
import Avatar from '../../components/Avatar';
import Button from '../../components/Button';
import {
  ArrowUpRight,
  Gear,
  BellRinging,
  ImageIcon,
  PaperPlaneRight,
  At,
  Check,
  X,
  EnvelopeSimpleIcon,
} from '@phosphor-icons/react/dist/ssr';
import MessageBubble from '../../components/MessageBubble';
import useTheme from '../../components/theme';
import ChatList from '../../components/ChatList';
import { AtIcon, EnvelopeIcon, Mailbox } from '@phosphor-icons/react';

export default function Home() {
  const [visible, setVisible] = useState(false);
  const [settingsVisible, setSettingsVisible] = useState(false);
  const [receivedInvitesVisible, setReceivedInvitesVisible] = useState(false);

  const { theme, accent, setTheme, setAccent } = useTheme();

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
          onSubmit={(event) => event.preventDefault()}
        >
          <label
            className="flex flex-col gap-2 text-sm font-medium"
            htmlFor="invite-email"
          >
            Email address
            <input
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
              id="invite-message"
              name="message"
              rows={4}
              placeholder="Opionally add a note..."
              className="w-full resize-y border border-border bg-panel px-4 py-3 text-sm text-foreground outline-none placeholder:text-muted focus:border-accent"
            />
          </label>
          <Button
            type="submit"
            text="Send invite"
            icon={PaperPlaneRight}
            className="mt-2 w-full bg-accent px-6 text-sm font-medium text-on-accent hover:bg-accent-hover hover:text-on-accent"
          />
        </form>
      </Modal>

      <Modal
        label="Received invites"
        visible={receivedInvitesVisible}
        onClose={() => setReceivedInvitesVisible(false)}
      >
        <h2 className="text-2xl font-medium tracking-tight">
          Received invites
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-foreground">
          Invitations waiting for your response.
        </p>
        <ul className="mt-6 flex max-h-[60dvh] flex-col divide-y divide-border overflow-y-auto border-y border-border">
          {[
            {
              name: 'Tejas Jagtap',
              message:
                'Hey, join me for a conversation. Would be great to catch up and share what we have been working on lately.',
            },
            {
              name: 'Tejas Jagtap',
              message:
                'I would like to invite you to our group chat. We use it to share updates and keep everyone in the loop.',
            },
            {
              name: 'Tejas Jagtap',
              message: 'Join me here when you have a moment!',
            },
          ].map((invite, index) => (
            <li key={index} className="flex min-w-0 items-center gap-3 py-4">
              <Avatar size="lg" />
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-foreground">
                  {invite.name}
                </p>
                <p
                  className="truncate text-sm text-foreground"
                  title={invite.message}
                >
                  {invite.message}
                </p>
              </div>
              <div className="flex shrink-0">
                <Button
                  icon={Check}
                  iconProps={{ size: 20, weight: 'bold' }}
                  className="text-green-500 hover:bg-green-950 hover:text-green-400"
                  aria-label={`Accept invite from ${invite.name}`}
                  title="Accept invite"
                />
                <Button
                  icon={X}
                  iconProps={{ size: 20, weight: 'bold' }}
                  className="text-red-500 hover:bg-red-950 hover:text-red-400"
                  aria-label={`Reject invite from ${invite.name}`}
                  title="Reject invite"
                />
              </div>
            </li>
          ))}
        </ul>
      </Modal>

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
        <ChatList />
      </section>

      <section
        className="grid min-h-0 min-w-0 grid-rows-[92px_minmax(0,1fr)_88px] max-[700px]:grid-rows-[76px_minmax(0,1fr)_76px]"
        aria-label="Conversation with Tejas Jagtap"
      >
        <header className="flex items-center gap-[15px] border-b border-border px-9 max-[1100px]:px-6 max-[700px]:gap-3 max-[700px]:px-4">
          <Avatar size="lg" />
          <div>
            <h2 className="mb-[7px] text-base font-semibold tracking-tight">
              Tejas Jagtap
            </h2>
            <p className="text-sm text-muted">Doing good...</p>
          </div>
          <span className="ml-auto flex items-center gap-4 font-mono text-xs leading-normal tracking-wide text-muted max-[1100px]:hidden">
            DIRECT MESSAGE <ArrowUpRight size={14} aria-hidden="true" />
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
          {Array.from({ length: 44 }, (_, i) => (
            <MessageBubble key={i} alignment={i % 2 === 0 ? 'left' : 'right'} />
          ))}
        </div>
        <div className="flex items-stretch gap-3 border-t border-border bg-panel py-[17px] pr-6 pl-9 max-[700px]:gap-0.5 max-[700px]:px-2.5 max-[700px]:py-3">
          <input
            type="text"
            aria-label="Message"
            placeholder="Write a message..."
            className="min-w-0 flex-1 border-0 bg-transparent px-2 py-0 text-sm text-foreground outline-none placeholder:text-muted max-[700px]:pl-1"
          />
          <Button
            icon={ImageIcon}
            className="w-[52px] text-secondary max-[700px]:min-w-[38px] max-[700px]:w-[38px] max-[700px]:p-[9px]"
            aria-label="Attach an image"
            title="Attach an image"
          />
          <Button
            icon={PaperPlaneRight}
            className="w-[54px] bg-accent text-on-accent hover:bg-accent-hover hover:text-on-accent max-[700px]:min-w-[38px] max-[700px]:w-[38px] max-[700px]:p-[9px]"
            aria-label="Send message"
            title="Send message"
          />
        </div>
      </section>
    </main>
  );
}
