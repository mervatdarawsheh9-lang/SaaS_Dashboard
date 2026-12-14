import React, { useRef, useState } from 'react';
import { ImageIcon, Trash2Icon, UploadIcon } from 'lucide-react';
import { Avatar } from '../ui/Avatar';
import { Button } from '../ui/Button';

interface PhotoFieldProps {
  name: string;
  value: string;
  onChange: (dataUrl: string) => void;
}

const MAX_BYTES = 2 * 1024 * 1024;

/**
 * Optional employee photo. Never required — with no photo the initials avatar
 * used everywhere else in the product is shown instead.
 */
export function PhotoField({ name, value, onChange }: PhotoFieldProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [error, setError] = useState<string | null>(null);

  const pick = (file: File | undefined) => {
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setError('That file is not an image.');
      return;
    }
    if (file.size > MAX_BYTES) {
      setError('Please use an image under 2 MB.');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      setError(null);
      onChange(typeof reader.result === 'string' ? reader.result : '');
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="flex flex-wrap items-center gap-5">
      <Avatar name={name || 'New employee'} src={value || undefined} size="xl" />

      <div className="min-w-0">
        <p className="text-sm font-medium text-ink-soft">
          Profile photo <span className="ml-1.5 text-xs font-normal text-ink-faint">optional</span>
        </p>
        <p className="mt-1 max-w-sm text-xs leading-relaxed text-ink-muted">
          A square image works best. Leave it empty and we show the employee's initials instead — nothing is blocked
          without a photo.
        </p>

        <div className="mt-3 flex flex-wrap items-center gap-2.5">
          <Button size="sm" icon={value ? UploadIcon : ImageIcon} onClick={() => inputRef.current?.click()}>
            {value ? 'Change photo' : 'Upload photo'}
          </Button>
          {value ?
          <Button size="sm" variant="danger" icon={Trash2Icon} onClick={() => onChange('')}>
              Remove
            </Button> :
          null}
        </div>

        {error ? <p className="mt-2 text-xs text-rose-ink">{error}</p> : null}

        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          className="sr-only"
          aria-label="Upload a profile photo"
          onChange={(event) => pick(event.target.files?.[0])} />
        
      </div>
    </div>);

}