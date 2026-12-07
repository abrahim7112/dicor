import { useEffect, useMemo, useRef, useState } from 'react';
import { ImagePlus, X } from 'lucide-react';
import { cn } from '@/lib/utils';

type FileUploaderProps = {
  files: File[];
  onChange: (files: File[]) => void;
  maxFiles?: number;
  maxSizeMb?: number;
};

export function FileUploader({ files, onChange, maxFiles = 5, maxSizeMb = 5 }: FileUploaderProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [error, setError] = useState('');
  const previews = useMemo(() => files.map((file) => URL.createObjectURL(file)), [files]);
  const [dragging, setDragging] = useState(false);

  useEffect(() => () => previews.forEach((url) => URL.revokeObjectURL(url)), [previews]);

  const addFiles = (incoming: FileList | null) => {
    if (!incoming) return;
    setError('');
    const next = [...files];
    for (const file of Array.from(incoming)) {
      if (next.length >= maxFiles) {
        setError(`يمكنك إرفاق ${maxFiles} صور كحد أقصى.`);
        break;
      }
      if (!file.type.startsWith('image/')) {
        setError('الملفات المسموحة هي الصور فقط.');
        continue;
      }
      if (file.size > maxSizeMb * 1024 * 1024) {
        setError(`حجم كل صورة يجب أن يكون أقل من ${maxSizeMb} ميجابايت.`);
        continue;
      }
      if (!next.some((item) => item.name === file.name && item.size === file.size)) {
        next.push(file);
      }
    }
    onChange(next.slice(0, maxFiles));
  };

  const removeFile = (index: number) => {
    onChange(files.filter((_, itemIndex) => itemIndex !== index));
    setError('');
  };

  return (
    <div>
      <div
        onDragOver={(event) => {
          event.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(event) => {
          event.preventDefault();
          setDragging(false);
          addFiles(event.dataTransfer.files);
        }}
        className={cn(
          'flex cursor-pointer flex-col items-center justify-center border border-dashed px-6 py-8 text-center transition-colors',
          dragging ? 'border-bronze bg-bronze/[0.06]' : 'border-line bg-cream/60 hover:border-charcoal/35',
        )}
        onClick={() => inputRef.current?.click()}
        onKeyDown={(event) => {
          if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            inputRef.current?.click();
          }
        }}
        role="button"
        tabIndex={0}
        aria-label="إرفاق صور للمشروع"
      >
        <span className="grid size-11 place-items-center rounded-full border border-line bg-ivory text-bronze">
          <ImagePlus className="size-4" />
        </span>
        <p className="mt-4 text-[13px] text-charcoal">اسحب الصور هنا أو اضغط للاختيار</p>
        <p className="mt-1.5 text-[10.5px] text-smoke/70">
          حتى {maxFiles} صور · JPG أو PNG أو WebP · بحد أقصى {maxSizeMb}MB للصورة
        </p>
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          multiple
          className="hidden"
          onChange={(event) => {
            addFiles(event.target.files);
            event.target.value = '';
          }}
        />
      </div>

      {error && <p className="mt-2 text-[11.5px] text-red-700">{error}</p>}

      {previews.length > 0 && (
        <ul className="mt-4 grid grid-cols-3 gap-2 sm:grid-cols-5">
          {previews.map((preview, index) => (
            <li key={preview} className="group relative aspect-square overflow-hidden bg-sand">
              <img src={preview} alt={`صورة مرفقة ${index + 1}`} className="h-full w-full object-cover" />
              <button
                type="button"
                onClick={() => removeFile(index)}
                aria-label={`إزالة الصورة ${index + 1}`}
                className="absolute end-1.5 top-1.5 grid size-6 place-items-center rounded-full bg-ink/70 text-ivory transition-colors hover:bg-ink"
              >
                <X className="size-3" />
              </button>
            </li>
          ))}
        </ul>
      )}
      {files.length > 0 && (
        <p className="mt-2 text-[10.5px] text-smoke/70">
          الصور تُستخدم كمرجع بصري. أرفقها في محادثة واتساب بعد فتحها من زر الإرسال.
        </p>
      )}
    </div>
  );
}
