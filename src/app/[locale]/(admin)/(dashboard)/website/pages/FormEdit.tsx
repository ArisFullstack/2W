"use client";
import { z } from "zod";
import { pageSchema } from "@/common/schemas/page.shemas";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslations } from "next-intl";
import { useForm } from "react-hook-form";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { putPageApi } from "@/common/api/page.api";
import { toast } from "sonner";
import { usePathname } from "next/navigation";
import { listWorkSpace } from "@/common/api/workspace.api";

const FormEdit = ({ group, defaultValue, setOpen }: { group: any; defaultValue: any; setOpen: any }) => {
  const t = useTranslations("COMPONENTS.FORM");
  const b = useTranslations("COMPONENTS.BUTTON");
  const formSchema = pageSchema();
  const queryClient = useQueryClient();
  const pathname = usePathname();

  const { mutate, isPending } = useMutation({
    mutationFn: putPageApi,
  });

  const { data } = useQuery({
    queryKey: ["workspace"],
    queryFn: () => listWorkSpace(),
  });

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: defaultValue?.name,
      path: defaultValue?.path,
      domain: defaultValue?.domain || undefined,
      groupId: defaultValue?.group?.id || undefined,
    },
  });

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    mutate(
      { data: values, path: defaultValue.path, type: "page" },
      {
        onSuccess: (data: any) => {
          form.reset();
          toast.success(data.message);
          queryClient.invalidateQueries({ queryKey: [`${pathname}`] });
          setOpen(false);
        },
        onError: (error) => {
          toast.error(error.message);
        },
      }
    );
  };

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
                  <Input
                    className='lowercase placeholder:normal-case'
                    placeholder={t("PLACEHOLDER.FIELD", { field: t("FIELD.PATH") })}
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name='groupId'
            render={({ field }) => (
              <FormItem>
                <FormLabel required>{t("FIELD.GROUP")}</FormLabel>
                <Select
                  disabled={group?.length == 0}
                  onValueChange={field.onChange}
                  defaultValue={field.value}
                  value={field.value}
                >
                  <FormControl>
                    <SelectTrigger disabled={!group} className='bg-card'>
                      <SelectValue placeholder={t("PLACEHOLDER.SELECT", { field: t("FIELD.GROUP") })} />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {group?.map((item: any) => (
                      <SelectItem key={item.id} value={item.id}>
                        {item.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name='domain'
            render={({ field }) => (
              <FormItem>
                <FormLabel required>{t("FIELD.DOMAIN")}</FormLabel>
                <Select
                  disabled={group?.length == 0}
                  onValueChange={field.onChange}
                  defaultValue={field.value}
                  value={field.value}
                >
                  <FormControl>
                    <SelectTrigger disabled={!group} className='bg-card'>
                      <SelectValue placeholder={t("PLACEHOLDER.SELECT", { field: t("FIELD.DOMAIN") })} />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {[{ domain: "all", name: "Toàn bộ trang" }, ...(data || [])].map((item: any) => (
                      <SelectItem key={item.domain} value={item.domain}>
                        {item.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />

          <div className='flex justify-end'>
            <Button loading={isPending}>{b("UPDATE")}</Button>
          </div>
        </div>
      </form>
    </Form>
  );
};

export default FormEdit;
