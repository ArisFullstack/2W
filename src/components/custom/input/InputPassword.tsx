"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { EyeIcon, EyeOffIcon } from "lucide-react";
import { useId, useState } from "react";

export default function InputPassword({ className, ...props }: React.ComponentProps<"input">) {
  const id = useId();
  const [isVisible, setIsVisible] = useState<boolean>(false);

  return (
    <div className='relative'>
      <Input id={id} className={`pe-9 ${className}`} type={isVisible ? "text" : "password"} {...props} />
      <Button
        variant={"icon"}
        type='button'
        onClick={() => setIsVisible((prev) => !prev)}
        aria-label={isVisible ? "Hide password" : "Show password"}
        aria-pressed={isVisible}
        aria-controls={id}
      >
        {isVisible ? (
          <EyeOffIcon size={16} aria-hidden='true' />
        ) : (
          <EyeIcon size={16} aria-hidden='true' />
        )}
      </Button>
    </div>
  );
}
