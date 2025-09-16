import * as React from 'react';
import { cn } from './lib/utils';

interface EditableInputProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
}

export function EditableInput({
  value,
  onChange,
  placeholder,
  className,
}: EditableInputProps) {
  const ref = React.useRef<HTMLDivElement>(null);

  // 同步外部 value 到 contenteditable
  React.useEffect(() => {
    if (ref.current && ref.current.innerText !== value) {
      ref.current.innerText = value;
    }
  }, [value]);

  // 输入事件
  const handleInput = () => {
    if (ref.current) {
      onChange(ref.current.innerText);
    }
  };

  // 点击修正逻辑（避免 iOS 把光标放到单词末尾）
  const handleClick = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;

    const x = e.clientX;
    const y = e.clientY;

    let range: Range | null = null;

    // 新 API
    const sel = window.getSelection();
    if (document.caretPositionFromPoint) {
      const pos = document.caretPositionFromPoint(x, y);
      if (pos) {
        range = document.createRange();
        range.setStart(pos.offsetNode, pos.offset);
        range.collapse(true);
      }
    } else if (document.caretRangeFromPoint) {
      // 老 API
      range = document.caretRangeFromPoint(x, y);
    }

    if (range && sel) {
      sel.removeAllRanges();
      sel.addRange(range);
    }
  };

  return (
    <div
      ref={ref}
      role="textbox"
      contentEditable
      suppressContentEditableWarning
      onInput={handleInput}
      onClick={handleClick}
      className={cn(
        'min-h-[2.5rem] w-full rounded-md border border-input bg-background px-3 py-2 text-sm shadow-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50',
        'whitespace-nowrap overflow-hidden',
        className,
        !value && 'text-muted-foreground'
      )}
      data-placeholder={placeholder}
    />
  );
}
