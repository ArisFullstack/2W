"use client";

import { useCharacterLimit } from "@/hooks/use-character-limit";
import { Textarea } from "@/components/ui/textarea";

export default function TextareaUi({ onChange, ...props }: React.ComponentProps<"textarea">) {
  const maxLength = 360;
  const {
    value,
    characterCount,
    handleChange,
    maxLength: limit,
  } = useCharacterLimit({
    maxLength,
  });

  return (
    <div className='*:not-first:mt-2'>
      <Textarea
        value={value}
        maxLength={maxLength}
        onChange={(e) => {
          handleChange(e);
          onChange?.(e);
        }}
        {...props}
      />
      <p className='text-muted-foreground mt-2 text-right text-xs' role='status' aria-live='polite'>
        <span className='tabular-nums'>{limit - characterCount}</span> characters left
      </p>
    </div>
  );
}
