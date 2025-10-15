"use client";
import { z } from "zod";
import { groupPagechema } from "@/common/schemas/page.shemas";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslations } from "next-intl";
import { useForm } from "react-hook-form";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { addGroupApi } from "@/common/api/page.api";
import { toast } from "sonner";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { slugifyString } from "@/common/utils/slugify";

const FormAddGroup = ({ setOpen }: { setOpen: any }) => {
  const t = useTranslations("COMPONENTS.FORM");
  const b = useTranslations("COMPONENTS.BUTTON");
  const formSchema = groupPagechema();
  const queryClient = useQueryClient();
  const pathname = usePathname();

  const { mutate, isPending } = useMutation({
    mutationFn: addGroupApi,
  });

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      path: "",
    },
  });

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    mutate(values, {
      onSuccess: () => {
        form.reset();
        toast.success("Add group page successfully");
        queryClient.invalidateQueries({ queryKey: ["group", pathname] });
        setOpen({ open: false });
      },
      onError: (error) => {
        toast.error(error.message);
      },
    });
  };

  const nameValue = form.watch("name");
  useEffect(() => {
    if (nameValue) {
      form.setValue("path", `/${slugifyString(nameValue)}`);
    }
  }, [nameValue, form]);

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)}>
        <div className='space-y-4'>
          <FormField
            control={form.control}
            name='name'
            render={({ field }) => (
              <FormItem>
                <FormLabel required>{t("FIELD.NAME")}</FormLabel>
                <FormControl>
                  <Input placeholder={t("PLACEHOLDER.FIELD", { field: t("FIELD.NAME") })} {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name='path'
            render={({ field }) => (
              <FormItem>
                <FormLabel required>{t("FIELD.PATH")}</FormLabel>
                <FormControl>
                  <Input placeholder={t("PLACEHOLDER.FIELD", { field: t("FIELD.PATH") })} {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <div className='flex justify-end'>
            <Button loading={isPending}>{b("CREATE")}</Button>
          </div>
        </div>
      </form>
    </Form>
  );
};

export default FormAddGroup;
