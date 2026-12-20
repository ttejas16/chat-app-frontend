import Modal from './Modal';
import Button from './Button';

const themes = [
  {
    id: 'charcoal',
    name: 'Charcoal',
    description: 'Neutral charcoal with orange and violet details.',
  },
  {
    id: 'paper',
    name: 'Paper',
    description: 'Clean white with orange and violet details.',
  },
  {
    id: 'midnight',
    name: 'Midnight',
    description: 'Deep slate with amber and violet details.',
  },
] as const;

const accents = [
  { id: 'blue', name: 'Blue', swatch: 'bg-blue-500' },
  { id: 'teal', name: 'Teal', swatch: 'bg-teal-500' },
  { id: 'rose', name: 'Rose', swatch: 'bg-rose-500' },
  { id: 'amber', name: 'Amber', swatch: 'bg-amber-500' },
  { id: 'violet', name: 'Violet', swatch: 'bg-violet-500' },
  { id: 'emerald', name: 'Emerald', swatch: 'bg-emerald-500' },
] as const;

export type Accent = (typeof accents)[number]['id'];
export type Theme = (typeof themes)[number]['id'];

type Props = {
  visible: boolean;
  onClose: () => void;
  theme: Theme;
  accent: Accent;
  onAccentChange: (accent: Accent) => void;
  onThemeChange: (theme: Theme) => void;
};

function SettingsModal({
  visible,
  onClose,
  theme,
  onThemeChange,
  accent,
  onAccentChange,
}: Props) {
  return (
    <Modal label="Settings" visible={visible} onClose={onClose}>
      <h2 className="pr-10 text-xl font-semibold tracking-tight">Settings</h2>
      <p className="mt-2 text-sm leading-relaxed text-muted">
        Make this space feel like yours.
      </p>
      <fieldset className="mt-8">
        <legend className="text-base font-semibold">Appearance</legend>
        <p
          className="mt-2 text-sm leading-relaxed text-muted"
          id="theme-description"
        >
          Choose a theme. Changes apply immediately.
        </p>
        <div className="mt-4 flex flex-col gap-3">
          {themes.map((option) => (
            <label
              key={option.id}
              className="flex cursor-pointer items-start gap-3 border border-border p-4 hover:bg-hover has-checked:border-accent has-checked:bg-selected has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-accent"
            >
              <input
                type="radio"
                name="theme"
                value={option.id}
                checked={theme === option.id}
                onChange={() => onThemeChange(option.id)}
                aria-describedby="theme-description"
                className="mt-1 size-4 shrink-0 cursor-pointer appearance-none border border-muted bg-surface checked:border-accent checked:bg-accent checked:shadow-[inset_0_0_0_3px_var(--color-surface)]"
              />
              <span className="min-w-0">
                <span className="block text-sm font-semibold">
                  {option.name}
                </span>
                <span className="mt-1 block text-sm leading-relaxed text-muted">
                  {option.description}
                </span>
              </span>
            </label>
          ))}
        </div>
      </fieldset>
      <fieldset className="mt-8">
        <legend className="text-base font-semibold">Accent color</legend>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          Applies to actions, selection, and focus in every theme.
        </p>
        <div className="mt-4 grid grid-cols-2 gap-3">
          {accents.map((option) => (
            <label
              key={option.id}
              className="flex cursor-pointer items-center gap-3 border border-border p-3 hover:bg-hover has-checked:border-accent has-checked:bg-selected has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-accent"
            >
              <input
                type="radio"
                name="accent"
                value={option.id}
                checked={accent === option.id}
                onChange={() => onAccentChange(option.id)}
                className="peer sr-only"
              />
              <span
                aria-hidden="true"
                className={`size-5 shrink-0 ${option.swatch}`}
              />
              <span className="text-sm font-medium">{option.name}</span>
              <span
                aria-hidden="true"
                className="ml-auto text-accent invisible peer-checked:visible"
              >
                ✓
              </span>
            </label>
          ))}
        </div>
      </fieldset>
      <div className="mt-8 flex justify-end border-t border-border pt-5">
        <Button
          text="Done"
          onClick={onClose}
          className="bg-accent px-6 text-sm font-medium text-on-accent hover:bg-accent-hover hover:text-on-accent"
        />
      </div>
    </Modal>
  );
}

export default SettingsModal;
