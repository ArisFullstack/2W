"use client";

import { ChevronDownIcon, ChevronUpIcon } from "lucide-react";
import { Button, Group, Input, NumberField, NumberFieldProps } from "react-aria-components";
import { useEffect, useState } from "react";

interface InputNumberUiProps extends Omit<NumberFieldProps, "children"> {
  value?: number;
  onChange?: (value: number) => void;
}

export default function InputNumberUi({ value, onChange, ...props }: InputNumberUiProps) {
  const [internalValue, setInternalValue] = useState<number | undefined>(value);

  useEffect(() => {
    setInternalValue(value);
  }, [value]);

  return (
    <NumberField
      value={internalValue}
      onChange={(val) => {
        setInternalValue(val);
        onChange?.(val as number);
      }}
      formatOptions={{ style: "decimal" }}
      {...props}
    >
      <Group className='border-input doutline-none data-focus-within:border-ring data-focus-within:ring-ring/50 data-focus-within:has-aria-invalid:ring-destructive/20 dark:data-focus-within:has-aria-invalid:ring-destructive/40 data-focus-within:has-aria-invalid:border-destructive relative inline-flex h-9 w-full items-center overflow-hidden rounded-md border text-sm whitespace-nowrap shadow-xs transition-[color,box-shadow] data-disabled:opacity-50 data-focus-within:ring-[3px]'>
        <Input className='bg-card flex-1 px-3 py-2' />
        <div className='flex h-[calc(100%+2px)] flex-col'>
          <Button
            slot='increment'
            className='border-input bg-card text-muted-foreground/80 hover:bg-accent hover:text-foreground -me-px flex h-1/2 w-6 flex-1 items-center justify-center border text-sm transition-[color,box-shadow] disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50'
          >
            <ChevronUpIcon size={12} aria-hidden='true' />
          </Button>
          <Button
            slot='decrement'
            className='border-input bg-card text-muted-foreground/80 hover:bg-accent hover:text-foreground -me-px -mt-px flex h-1/2 w-6 flex-1 items-center justify-center border text-sm transition-[color,box-shadow] disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50'
          >
            <ChevronDownIcon size={12} aria-hidden='true' />
          </Button>
        </div>
      </Group>
    </NumberField>
  );
}
