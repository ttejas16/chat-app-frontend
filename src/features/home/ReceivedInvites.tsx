import Modal from '../../components/Modal';
import Avatar from '../../components/Avatar';
import Button from '../../components/Button';
import { Check, X } from '@phosphor-icons/react/dist/ssr';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { acceptInvite, getInvites, rejectInvite } from '../../api/invite.api';
import Skeleton from '../../components/Skeleton';
import { useToast } from '../../components/toast';

export default function ReceivedInvites({
  visible,
  onClose,
}: {
  visible: boolean;
  onClose: () => void;
}) {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const { data, isLoading } = useQuery({
    queryKey: ['invites'],
    queryFn: getInvites,
    refetchOnWindowFocus: false
  });

  const acceptInviteMutation = useMutation({
    mutationFn: acceptInvite,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['rooms'] });
      toast({ type: 'info', msg: 'Invite accepted' });
    },
    onError: (e) => {
      toast({ type: 'danger', msg: e.message });
    },
  });

  const rejectInviteMutation = useMutation({
    mutationFn: rejectInvite,
    onSuccess: () => {
      toast({ type: 'warning', msg: 'Invite rejected.' });
    },
    onError: (e) => {
      toast({ type: 'danger', msg: e.message });
    },
  });

  return (
    <>
      <Modal
        label="Received invites"
        visible={visible}
        onClose={() => onClose()}
      >
        <h2 className="text-2xl font-medium tracking-tight">
          Received invites
        </h2>
        {isLoading ? (
          <Skeleton length={4} />
        ) : (
          <>
            <p className="mt-2 text-sm leading-relaxed text-foreground">
              Invitations waiting for your response.
            </p>
            <ul className="mt-6 flex max-h-[60dvh] flex-col divide-y divide-border overflow-y-auto border-1 border-border">
              {(data.invites ?? []).map(
                (invite: {
                  id: string;
                  inviteMessage: string;
                  invitedBy: { name: string; id: string };
                }) => (
                  <li
                    key={invite.id}
                    className="flex min-w-0 items-center gap-3 py-4"
                  >
                    <Avatar size="lg" />
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-semibold text-foreground">
                        {invite.invitedBy.name}
                      </p>
                      <p
                        className="truncate text-sm text-foreground"
                        title={invite.inviteMessage}
                      >
                        {invite.inviteMessage}
                      </p>
                    </div>
                    <div className="flex shrink-0">
                      <Button
                        disabled={
                          acceptInviteMutation.isPending ||
                          rejectInviteMutation.isPending
                        }
                        onClick={() => {
                          queryClient.invalidateQueries({
                            queryKey: ['invites'],
                          });
                          acceptInviteMutation.mutate(invite.id);
                        }}
                        icon={Check}
                        iconProps={{ size: 20, weight: 'bold' }}
                        className="text-green-500 hover:bg-green-950 hover:text-green-400"
                        aria-label={`Accept invite from ${invite.invitedBy.name}`}
                        title="Accept invite"
                      />
                      <Button
                        disabled={
                          acceptInviteMutation.isPending ||
                          rejectInviteMutation.isPending
                        }
                        onClick={() => {
                          queryClient.invalidateQueries({ queryKey:['invites']})
                          rejectInviteMutation.mutate(invite.id);
                        }}
                        icon={X}
                        iconProps={{ size: 20, weight: 'bold' }}
                        className="text-red-500 hover:bg-red-950 hover:text-red-400"
                        aria-label={`Reject invite from ${invite.invitedBy.name}`}
                        title="Reject invite"
                      />
                    </div>
                  </li>
                ),
              )}
              {!data?.invites?.length && (
                <span className="px-4 py-4 text-sm text-muted ">
                  Nothing to see here...
                </span>
              )}
            </ul>
          </>
        )}
      </Modal>
    </>
  );
}
