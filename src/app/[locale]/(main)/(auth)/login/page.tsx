"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useLocale, useTranslations } from "next-intl";
import InputPassword from "@/components/custom/input/InputPassword";
import { Separator } from "@/components/ui/separator";
import { H2, Small, Span } from "@/components/ui/typography";
import { loginSchema } from "@/common/schemas/auth.schemas";
import Link from "next/link";
import { getPathname } from "@/i18n/routing";
import { useMutation } from "@tanstack/react-query";
import { loginMutationFn } from "@/common/api/auth.api";
import { toast } from "sonner";
import { GoogleLogin, GoogleOAuthProvider } from "@react-oauth/google";
import { useTheme } from "next-themes";

export default function SignUp() {
  const { systemTheme, theme } = useTheme();
  const locale = useLocale();
  const t = useTranslations("COMPONENTS.FORM");
  const l = useTranslations("PAGES.AUTH");
  const formSchema = loginSchema();

  const { mutate, isPending } = useMutation({
    mutationFn: loginMutationFn,
  });

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    mutate(values, {
      onSuccess: () => {
        window.location.pathname = "/dashboard";
        toast.success("Đăng nhập thành công");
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
          <div className='space-y-4'>
            <H2 className='text-center text-primary uppercase'>{l("LOGIN")}</H2>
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
              name='password'
              render={({ field }) => (
                <FormItem>
                  <FormLabel required>{t("FIELD.PASSWORD")}</FormLabel>
                  <FormControl>
                    <InputPassword
                      placeholder={t("PLACEHOLDER.FIELD", { field: t("FIELD.PASSWORD") })}
                      autoComplete='current-password'
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className='flex justify-between'>
              <Small>
                {l("DONT_HAVE_ACCOUNT")}
                <Span className='text-primary ms-1'>
                  <Link href={getPathname({ href: "/register", locale })}>{l("REGISTER")}</Link>
                </Span>
              </Small>
              <Span className='text-primary'>
                <Link href={getPathname({ href: "/password/forgot", locale })}>
                  {l("FORGOT_PASSWORD")}
                </Link>
              </Span>
            </div>

            <Button loading={isPending} className='w-full uppercase' type='submit'>
              {l("LOGIN")}
            </Button>
          </div>
        </form>
      </Form>
      <div className='relative my-4 flex items-center justify-center overflow-hidden'>
        <Separator />
        <div className='py-1 px-2 rounded-full text-center text-xs mx-1'>{l("OR")}</div>
        <Separator />
      </div>

      <GoogleOAuthProvider clientId='<your_client_id>'>
        <GoogleLogin
          theme={(theme === "system" ? systemTheme : theme) === "dark" ? "filled_black" : "outline"}
          onSuccess={(credentialResponse) => {
            console.log(credentialResponse);
          }}
          onError={() => {
            console.log("Login Failed");
          }}
        />
      </GoogleOAuthProvider>
    </>
  );
}
