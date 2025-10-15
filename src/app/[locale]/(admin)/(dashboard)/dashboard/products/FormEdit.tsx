"use client";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslations } from "next-intl";
import { useForm } from "react-hook-form";
import { Form, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Button } from "@/components/ui/button";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { usePathname, useSearchParams } from "next/navigation";
import { useEffect } from "react";
import { slugifyString } from "@/common/utils/slugify";
import { FieldSelect, FieldText, FieldTextArea } from "@/components/custom/table/Field";
import { addProductApi, delGroupProductApi, putProductApi } from "@/common/api/product.api";
import { productSchema } from "@/common/schemas/product.schemas";
import FileUpload from "@/components/custom/upload/FileUpload";
import { toast } from "sonner";

const FormEdit = ({ group, setOpen, defaultValue }: { group: any; setOpen: any; defaultValue: any }) => {
  const t = useTranslations("COMPONENTS.FORM");
  const b = useTranslations("COMPONENTS.BUTTON");
  const formSchema = productSchema();
  const queryClient = useQueryClient();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const domain = searchParams.get("domain") || "";

  const { mutate, isPending } = useMutation({
    mutationFn: putProductApi,
  });

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: defaultValue?.name,
      path: defaultValue?.path,
      description: defaultValue?.description,
      domain: defaultValue?.domain,
      image: defaultValue?.image,
      price: defaultValue?.price,
      categoryId: undefined,
    },
  });

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    mutate(
      { data: values, id: defaultValue?.id },
      {
        onSuccess: () => {
          form.reset();
          toast.success("Add page successfully");
          queryClient.invalidateQueries({ queryKey: [`${pathname}`] });
          setOpen(false);
        },
        onError: (error) => {
          toast.error(error.message);
        },
      }
    );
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
          <FieldText control={form.control} name='name' label={t("FIELD.NAME")} />
          <FieldText control={form.control} name='path' label={t("FIELD.PATH")} />

          {/* <FieldSelect
            name={"categoryId"}
            label={t("FIELD.GROUP")}
            control={form.control}
            options={group?.map((item: any) => ({
              value: item?.id,
              label: item?.name,
            }))}
            onDelete={async (value) => {
              await delGroupProductApi(value);
            }}
          /> */}

          <FieldText name={"price"} label={t("FIELD.PRICE")} control={form.control} />

          <FieldTextArea control={form.control} name='description' label={t("FIELD.DESCRIPTION")} />

          <div className='flex w-full'>
            <FormField
              control={form.control}
              name='image'
              render={({ field }) => (
                <FormItem className='w-40'>
                  <FormLabel>Ảnh</FormLabel>
                  <FileUpload
                    folder={"products"}
                    initialSrc={field.value}
                    onUploadSuccess={(src) => field.onChange(src)}
                  />
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <div className='flex justify-end'>
            <Button loading={isPending}>{b("CREATE")}</Button>
          </div>
        </div>
      </form>
    </Form>
  );
};

export default FormEdit;
