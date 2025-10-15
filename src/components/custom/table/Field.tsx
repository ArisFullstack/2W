import { FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { useTranslations } from "next-intl";
import { Control } from "react-hook-form"; // Import the correct Control type
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { X } from "lucide-react";
import { useState } from "react";
import Empty from "../others/Empty";
import InputNumberUi from "../input/InputNumber";
import { Textarea } from "@/components/ui/textarea";

const FieldText = ({ control, name, label }: { control: Control<any>; name: string; label: string }) => {
  const t = useTranslations("COMPONENTS.FORM");
  return (
    <FormField
      control={control}
      name={name}
      render={({ field }) => (
        <FormItem>
          <FormLabel className='capitalize' required>
            {label}
          </FormLabel>
          <FormControl>
            <Input placeholder={t("PLACEHOLDER.FIELD", { field: name })} {...field} />
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  );
};

export const FieldTextArea = ({
  control,
  name,
  label,
}: {
  control: Control<any>;
  name: string;
  label: string;
}) => {
  const t = useTranslations("COMPONENTS.FORM");
  return (
    <FormField
      control={control}
      name={name}
      render={({ field }) => (
        <FormItem className='flex-1'>
          <FormLabel className='capitalize' required>
            {label}
          </FormLabel>
          <FormControl>
            <Textarea placeholder={t("PLACEHOLDER.FIELD", { field: name })} {...field} />
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  );
};

const FieldNumber = ({
  control,
  name,
  label,
}: {
  control: Control<any>;
  name: string;
  label: string;
}) => {
  return (
    <FormField
      control={control}
      name={name}
      render={({ field }) => (
        <FormItem className='flex-1'>
          <FormLabel className='capitalize' required>
            {label}
          </FormLabel>
          <FormControl>
            <InputNumberUi value={field.value} onChange={(val) => field.onChange(val)} />
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  );
};

const FieldBoolean = ({
  control,
  name,
  label,
}: {
  control: Control<any>;
  name: string;
  label: string;
}) => {
  return (
    <FormField
      control={control}
      name={name}
      render={({ field }) => (
        <FormItem className='flex-1'>
          <FormLabel className='capitalize' required>
            {label}
          </FormLabel>
          <FormControl>
            <Input type='checkbox' {...field} />
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  );
};

interface FieldSelectProps {
  control: Control<any>;
  name: string;
  label: string;
  options: { value: string; label: string }[];
  onSave?: (data: any) => Promise<any>;
  onDelete?: (value: string) => Promise<any>;
  apiEndpoint?: string;
}

const FieldSelect = ({ control, name, label, options: initialOptions, onDelete }: FieldSelectProps) => {
  const t = useTranslations("COMPONENTS.FORM");
  const [options, setOptions] = useState(initialOptions);
  const [isLoading, setIsLoading] = useState(false);

  const handleDeleteOption = async (valueToDelete: string) => {
    setIsLoading(true);
    try {
      if (onDelete) {
        // Call API to delete option
        await onDelete(valueToDelete);
      }

      // Update local state after successful API call or if no API function provided
      setOptions(options.filter((option) => option.value !== valueToDelete));
    } catch (error) {
      console.error("Failed to delete option:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <FormField
      control={control}
      name={name}
      render={({ field }) => (
        <FormItem className='flex-1'>
          <FormLabel required>{label}</FormLabel>
          <Select onValueChange={field.onChange} value={field.value}>
            <FormControl>
              <SelectTrigger className='bg-card w-full'>
                <SelectValue
                  placeholder={t("PLACEHOLDER.SELECT", {
                    field: label,
                  })}
                />
              </SelectTrigger>
            </FormControl>
            <SelectContent className='max-h-72 overflow-y-auto'>
              {options?.length > 0 ? (
                options.map((item) => (
                  <div key={item.value} className='flex items-center justify-between'>
                    <SelectItem value={item.value}>{item.label}</SelectItem>
                    <Button
                      variant='ghost'
                      size='sm'
                      className='h-8 w-8 p-0 text-destructive'
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        if (field.value === item.value) {
                          field.onChange("");
                        }
                        handleDeleteOption(item.value);
                      }}
                      disabled={isLoading}
                    >
                      <X />
                    </Button>
                  </div>
                ))
              ) : (
                <div className='flex justify-center items-center'>
                  <Empty />
                </div>
              )}
            </SelectContent>
          </Select>
        </FormItem>
      )}
    />
  );
};

export { FieldText, FieldNumber, FieldBoolean, FieldSelect };
