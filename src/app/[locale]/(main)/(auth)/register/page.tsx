"use client";

import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useTranslations } from "next-intl";
import InputPassword from "@/components/custom/input/InputPassword";
import { Separator } from "@/components/ui/separator";
import Link from "next/link";
import { useLocale } from "next-intl";
import { getPathname } from "@/i18n/routing";
import { H2 } from "@/components/ui/typography";
import { registerSchema } from "@/common/schemas/auth.schemas";
import { useMutation } from "@tanstack/react-query";
import { registerMutationFn } from "@/common/api/auth.api";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import ReCAPTCHA from "react-google-recaptcha";

export default function SignUp() {
  const locale = useLocale();
  const router = useRouter();

  const formSchema = registerSchema();
  const r = useTranslations("PAGES.AUTH");
  const t = useTranslations("COMPONENTS.FORM");

  // State reCAPTCHA
  const [recaptchaToken, setRecaptchaToken] = useState<string | null>(null);

  const { mutate, isPending } = useMutation({
    mutationFn: registerMutationFn,
  });

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      password: "",
    },
  });

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    if (!recaptchaToken) {
      toast.error("Please verify the reCAPTCHA");
      return;
    }

    mutate(values, {
      onSuccess: () => {
        router.push("/login");
      },
      onError: (error) => {
        toast.error(error.message, {
          position: "bottom-center",
        });
      },
    });
  };

  return (
    <>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <div className='space-y-3'>
            <H2 className='text-center text-primary uppercase'>{r("REGISTER")}</H2>
            <FormField
              name='name'
              control={form.control}
              render={({ field }) => (
                <FormItem>
                  <FormLabel required>{t("FIELD.NAME")}</FormLabel>
                  <FormControl>
                    <Input
                      className='capitalize placeholder:normal-case'
                      placeholder={t("PLACEHOLDER.FIELD", { field: t("FIELD.NAME") })}
                      autoComplete='name'
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name='email'
              render={({ field }) => (
                <FormItem>
                  <FormLabel required>{t("FIELD.EMAIL")}</FormLabel>
                  <FormControl>
                    <Input
                      className='lowercase placeholder:normal-case'
                      placeholder={t("PLACEHOLDER.FIELD", { field: t("FIELD.EMAIL") })}
                      autoComplete='email'
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name='phone'
              render={({ field }) => (
                <FormItem>
                  <FormLabel required>{t("FIELD.PHONE")}</FormLabel>
                  <FormControl>
                    <Input
                      className='lowercase placeholder:normal-case'
                      placeholder={t("PLACEHOLDER.FIELD", { field: t("FIELD.PHONE") })}
                      autoComplete='tel'
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name='password'
              render={({ field }) => (
                <FormItem>
                  <FormLabel required>{t("FIELD.PASSWORD")}</FormLabel>
                  <FormControl>
                    <InputPassword
                      placeholder={t("PLACEHOLDER.FIELD", { field: t("FIELD.PASSWORD") })}
                      autoComplete='new-password'
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className='flex items-center justify-center'>
              <ReCAPTCHA
                theme='dark'
                hl={locale}
                sitekey='6LeMa-kqAAAAAFQwxB7fF7jY-7k5g188nYlE6zKX'
                onChange={(token) => setRecaptchaToken(token)}
              />
            </div>

            <Button disabled={!recaptchaToken || isPending} className='w-full uppercase' type='submit'>
              {r("REGISTER")}
            </Button>
          </div>
        </form>
      </Form>

      <div className='relative my-4 flex items-center justify-center overflow-hidden'>
        <Separator />
        <div className='py-1 px-2 rounded-full text-center text-xs mx-1'>{r("OR")}</div>
        <Separator />
      </div>

      <Link href={getPathname({ href: "/login", locale })}>
        <Button className='w-full uppercase' variant='outline'>
          {r("LOGIN")}
        </Button>
      </Link>
    </>
  );
}
