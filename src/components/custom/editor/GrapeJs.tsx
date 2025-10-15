"use client";
import { useRouter } from "next/navigation";

import GrapesJsStudio, { StudioCommands } from "@grapesjs/studio-sdk/react";
import {
  accordionComponent,
  canvasEmptyState,
  flexComponent,
  iconifyComponent,
  rteTinyMce,
  swiperComponent,
  tableComponent,
  canvasGridMode,
  canvasFullSize,
  layoutSidebarButtons,
} from "@grapesjs/studio-sdk-plugins";
import type { Editor } from "grapesjs";
import "@/asset/css/njs.css";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useTranslations } from "next-intl";
import { putPageApi } from "@/common/api/page.api";
import { pageSchema } from "@/common/schemas/page.shemas";

import env from "@/common/configs/env";

import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Span } from "@/components/ui/typography";
import { Input } from "@/components/ui/input";

import {
  Accordion,
  Col1,
  Col2,
  Col3,
  Row2,
  Row3,
  SeoStudio,
  TemplateStudio,
} from "@/common/icon/IconStudio";
import { useRef } from "react";

const types = {
  page: "page",
  layout: "layout",
  course: "course",
};

type TypeKeys = keyof typeof types;

export default function GrapesJs({
  path,
  domain,
  data,
  name = "Page",
  type = "page",
}: {
  path?: Array<string>;
  name?: string;
  domain: string;
  data?: any;
  type: TypeKeys;
}) {
  const formSchema = pageSchema();
  const router = useRouter();
  const t = useTranslations("COMPONENTS.FORM");
  const pathName = `/${path?.join("/")}`;
  const folder = `${path?.join("-")}`;

  const editorRef = useRef<Editor | null>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      path: pathName,
      edit: {},
      content: {},
      status: "",
      domain: domain,
    },
  });

  const onReady = (editor: Editor) => {
    editorRef.current = editor;
    const blocksToRemove = [
      "link",
      "quote",
      "text-basic",
      "text-section",
      "column1",
      "column2",
      "column3",
      "column3-7",
      "navbar",
      "imageBox",
      "heading",
      "divider",
    ];
    blocksToRemove.forEach((block) => editor.BlockManager.remove(block));
  };

  const onSubmit = async (values: z.infer<typeof formSchema>, action: "DRAFT" | "PUBLISHED") => {
    await putPageApi({
      data: { ...values, status: action },
      path: pathName,
      type,
    })
      .then((data: any) => {
        if (type === types.page && data?.path !== pathName) {
          router.push(`/edit/${data.path}`);
        }
        const editor = editorRef.current;
        console.log(editor);

        toast.success(data.message, { id: "updatePage" });
      })
      .catch((err: any) => {
        toast.error(err.message);
      });
  };

  return (
    <GrapesJsStudio
      className='h-full'
      options={{
        onReady,
        licenseKey: "165029dc16f24ff98cb6e8323189da72a586d8b02ca443578476663df0ee8a9e",
        layout: {
          default: {
            type: "row",
            height: "100%",
          },
        },
        plugins: [
          canvasFullSize?.init({
            deviceMaxWidth: 1300,
            deviceMinHeigth: 700,
            canvasOffsetX: 15,
            canvasOffsetY: 15,
            frameBorderRadius: 0,
            frameTransition: 0.3,
          }),
          layoutSidebarButtons.init({
            sidebarButtons({ breakpoint, sidebarButtons, createSidebarButton }) {
              return !breakpoint
                ? [
                    createSidebarButton({
                      id: "panelBlocks",
                      icon: "plusBox",
                      label: "Blocks",
                      layoutComponent: { type: "panelBlocks", symbols: false },
                    }),
                    createSidebarButton({
                      id: "panelPagesLayers",
                      icon: "layers",
                      label: "Layers",
                      layoutComponent: { type: "panelLayers" },
                    }),
                    createSidebarButton({
                      id: "panelGlobalStyles",
                      icon: TemplateStudio,
                      label: "Template",
                      layoutComponent: {
                        type: "panelTemplates",
                        style: {
                          marginLeft: "0.5rem",
                          paddingBottom: "0.6rem",
                        },
                        content: { itemsPerRow: 1 },
                      },
                    }),
                    createSidebarButton({
                      id: "panelAssets",
                      icon: SeoStudio,
                      label: "SEO",
                      layoutComponent: {
                        type: "panelPageSettings",
                      },
                    }),
                  ]
                : sidebarButtons;
            },
            rootLayout({ breakpoint, rootLayout, sidebarButtons, createSidebarButton }) {
              if (breakpoint === 768) {
                return {
                  ...rootLayout,
                  children: [
                    { type: "canvas" },
                    {
                      type: "sidebarBottom",
                      style: { padding: "0 5px", alignItems: "center", gap: 10, minHeight: 39 },
                      children: [
                        ...sidebarButtons,
                        createSidebarButton({
                          id: "customButton",
                          icon: "flare",
                          label: "Custom",
                          layoutCommand: { placer: { type: "absolute", position: "right" } },
                          layoutComponent: {
                            type: "custom",
                            render: () => "Custom layout",
                          },
                        }),
                        { type: "devices", style: { width: 100, marginLeft: "auto" } },
                      ],
                    },
                  ],
                };
              }

              return {
                ...rootLayout,
                children: [
                  {
                    type: "sidebarLeft",
                    resizable: false,
                    style: {
                      padding: "10px 5px",
                      alignItems: "center",
                      width: 45,
                      gap: 10,
                    },
                    children: [...sidebarButtons],
                  },
                  {
                    id: "sidebarButtonsTarget",
                    type: "column",
                    style: {
                      overflow: "hidden",
                    },
                  },
                  {
                    type: "canvasSidebarTop",
                    sidebarTop: {
                      leftContainer: {
                        buttons: () => [
                          {
                            id: "toggle-datasources-preview",
                            title: "Toggle Data Sources",
                            icon: "databaseOutlineOn",
                            onClick: ({ editor }: { editor: Editor }) => {
                              editor.runCommand("studio:toggleStateDataSource");
                            },
                            editorEvents: {
                              ["studio:toggleDataSourcesPreview"]: ({
                                fromEvent,
                                setState,
                              }: {
                                fromEvent: any;
                                setState: any;
                              }) => {
                                setState({ active: fromEvent.showPlaceholder });
                              },
                            },
                          },
                        ],
                      },
                      rightContainer: {
                        buttons: ({ items }: { items: any }) =>
                          type == types.page
                            ? [
                                ...items,
                                {
                                  id: "openLinkPage",
                                  size: "s",
                                  icon: `<svg fill="#000000" version="1.1" id="Layer_1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 72 72" enable-background="new 0 0 72 72" xml:space="preserve"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"> <g> <g> <path d="M18.321,69.07c-2.874,0-5.775-0.845-8.31-2.604l-0.534-0.371c-6.614-4.593-8.259-13.712-3.666-20.326l13.931-18.588 c2.183-3.146,5.522-5.292,9.361-5.984c3.839-0.694,7.717,0.152,10.921,2.377l0.534,0.37c2.72,1.888,4.735,4.676,5.675,7.85 c0.313,1.059-0.291,2.172-1.351,2.485c-1.058,0.311-2.171-0.29-2.485-1.351c-0.691-2.337-2.116-4.308-4.119-5.698l-0.534-0.37 c-2.328-1.617-5.146-2.231-7.931-1.727c-2.787,0.503-5.212,2.061-6.828,4.388L9.055,48.108 c-3.293,4.744-2.099,11.365,2.704,14.701l0.534,0.371c4.801,3.334,11.423,2.142,14.759-2.66l4.256-6.126 c0.631-0.905,1.875-1.129,2.784-0.501c0.906,0.631,1.131,1.877,0.501,2.784l-4.256,6.125C27.504,66.882,22.948,69.07,18.321,69.07 z"></path> </g> <g> <path d="M40.297,51.043c-2.877,0-5.784-0.844-8.323-2.606l-0.538-0.375c-2.718-1.888-4.731-4.674-5.669-7.845 c-0.313-1.06,0.292-2.172,1.351-2.485c1.063-0.313,2.173,0.291,2.485,1.351c0.69,2.335,2.114,4.305,4.117,5.696l0.538,0.375 c4.799,3.332,11.421,2.138,14.757-2.664l13.93-18.59c3.294-4.744,2.1-11.365-2.703-14.701l-0.53-0.365 c-2.332-1.621-5.147-2.232-7.936-1.731c-2.787,0.503-5.212,2.061-6.828,4.388l-4.255,6.125c-0.63,0.908-1.876,1.132-2.783,0.502 s-1.132-1.876-0.502-2.783l4.255-6.125c2.225-3.205,5.564-5.351,9.404-6.043c3.838-0.691,7.718,0.153,10.922,2.379l0.529,0.365 c6.62,4.598,8.264,13.717,3.67,20.33l-13.93,18.59C49.453,48.868,44.914,51.043,40.297,51.043z"></path> </g> <g> <path d="M52.76,33.106c-0.209,0-0.419-0.065-0.599-0.2c-0.442-0.331-0.532-0.958-0.2-1.399l0.548-0.73 c0.331-0.442,0.959-0.53,1.399-0.2c0.442,0.331,0.532,0.958,0.2,1.399l-0.548,0.73C53.364,32.969,53.064,33.106,52.76,33.106z"></path> </g> <g> <path d="M55.047,30.056c-0.209,0-0.419-0.065-0.599-0.2c-0.442-0.331-0.532-0.958-0.2-1.399l4.426-5.904 c1.061-1.528,1.471-3.414,1.134-5.28c-0.337-1.867-1.38-3.491-2.938-4.572l-0.343-0.237c-0.454-0.315-0.567-0.938-0.253-1.392 c0.313-0.454,0.936-0.568,1.392-0.253l0.344,0.238c1.997,1.387,3.334,3.468,3.766,5.86s-0.094,4.81-1.48,6.806l-4.447,5.934 C55.651,29.918,55.352,30.056,55.047,30.056z"></path> </g> </g> </g></svg>`,
                                  onClick: () => {
                                    const url =
                                      type !== types.layout && pathName !== "/trang-chu"
                                        ? pathName
                                        : "/";
                                    const a = Object.assign(document.createElement("a"), {
                                      href: url,
                                      target: "_blank",
                                      rel: "noopener noreferrer",
                                    });
                                    a.click();
                                  },
                                },
                              ]
                            : [...items],
                      },
                    },
                  },
                  {
                    type: "sidebarRight",
                  },
                ],
              };
            },
          }),
          canvasGridMode?.init({
            styleableGrid: true,
          }),
          flexComponent?.init({
            blocks: false,
          }),
          rteTinyMce.init({
            enableOnClick: true,
            loadConfig: ({ config }) => {
              return {
                plugins: `${config.plugins} quickbars`,
                toolbar: false,
                quickbars_selection_toolbar:
                  "bold italic link underline strikethrough | alignleft aligncenter alignright alignjustify | bullist numlist",
              };
            },
          }),
          swiperComponent.init({
            block: false,
            cdnScript: `/assets/js/swiper-bundle.min.js`,
            cdnStyle: `/assets/css/swiper-bundle.min.css`,
          }),
          iconifyComponent.init({
            block: false,
          }),
          canvasEmptyState?.init({
            emptyStates: [
              {
                isValid: ({ component }) => component.is("swiper-slide"),
                render: ({ editor, component, mount }) => {
                  const container = document.createElement("div");
                  container.className = "empty-state-wrapper";
                  container.innerHTML = `
                  <button class="empty-state-column__btn">Add text to column</button>
                  <style>
                    .empty-state-wrapper {
                      display: flex;
                      justify-content: center;
                      align-items: center;
                    }
                    .empty-state-column__btn {
                      background-color: #8b5cf6;
                      padding: 8px 16px;
                      margin: 0;
                      color: white;
                      border: none;
                      cursor: pointer;
                      border-radius: 4px;
                    }
                  </style>
                `;
                  const btn = container.querySelector("button");
                  btn?.addEventListener("click", () => {
                    const textCmp = component.append("<div>New Text</div>")[0];
                    editor.select(textCmp);
                    textCmp.trigger("active");
                  });
                  mount(container);
                },
              },
            ],
          }),
          accordionComponent.init({
            block: false,
            blockGroup: false,
          }),
          tableComponent.init({
            block: { category: "Extra", label: "My Table" },
          }),
          {
            id: "grapesjs-tui-image-editor",
            src: "https://unpkg.com/grapesjs-tui-image-editor",
            options: {
              config: {
                includeUI: {
                  initMenu: "filter",
                },
                cssMaxWidth: 700,
                cssMaxHeight: 500,
                usageStatistics: false,
              },
            },
          },
          {
            id: "grapesjs-custom-code",
            src: "https://unpkg.com/grapesjs-custom-code",
            options: {
              blockCustomCode: {
                label: "Import code",
                category: "Basic",
              },
              placeholderScript: "",
            },
          },
        ],
        blocks: {
          default: [
            {
              label: "Slider",
              category: "Basic",
              media:
                '<svg viewBox="0 0 24 24"><path d="M22 7.6c0-1-.5-1.6-1.3-1.6H3.4C2.5 6 2 6.7 2 7.6v9.8c0 1 .5 1.6 1.3 1.6h17.4c.8 0 1.3-.6 1.3-1.6V7.6zM21 18H3V7h18v11z" fill-rule="nonzero"/><path d="M4 12.5L6 14v-3zM20 12.5L18 14v-3z"/></svg>',
              content: `
              <style>
                .swiper-slide img {
                  width: 100%;
                  height: 100%;
                  object-fit: cover;
                }
              </style>
              
              <div class="swiper" style="height: 100vh">
                <div class="swiper-wrapper">
                  <div class="swiper-slide"></div>
                  <div class="swiper-slide"></div>
                  <div class="swiper-slide"></div>
                </div>
                <div class="swiper-pagination"></div>
                <div class="swiper-button-next"></div>
                <div class="swiper-button-prev"></div>
              </div>`,
            },
            {
              label: "Accordion",
              category: "Basic",
              media: Accordion,
              content: `
              <style>
                .cls-accordion-group {
                  display: flex;
                  flex-direction: column;
                  gap: 10px;
                }
                .cls-summary {
                  cursor: pointer;
                  display: flex;
                  align-items: center;
                  justify-content: space-between;
                  background-color: var(--color-card);
                  padding: 10px;
                  border: 1px solid var(--color-border);
                  border-radius: 5px;
                }
                .cls-content {
                  padding: 10px;
                }
              </style>
              
              <div data-gjs-type="accordion-group" class="cls-accordion-group">
                <details data-gjs-type="accordion">
                  <summary data-gjs-type="accordion-header" class="cls-summary">
                    <div class="w-full">Accordion 1</div>
                    <div data-gjs-type="accordion-marker"></div>
                  </summary>
                  <div data-gjs-type="accordion-content" class="cls-content">
                    <div>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</div>
                  </div>
                </details>
              </div>
            </div>
            `,
            },
            {
              label: "1 Columns",
              media: Col1,
              content: `
              <style>
                @media (max-width:992px) {
                  .gjs-plg-flex-row {
                    flex-direction: column;
                  }
                }
              </style>
              <div data-gjs-type="flex-row">
                <div data-gjs-type="flex-column" style="flex-basis: 100%"></div>
              </div>`,
            },
            {
              label: "2 Columns",
              media: Col2,
              content: `
              <style>
                @media (max-width:992px) {
                  .gjs-plg-flex-row {
                    flex-direction: column;
                  }
                }
              </style>
              <div data-gjs-type="flex-row">
                <div data-gjs-type="flex-column" style="flex-basis: 50%"></div>
                <div data-gjs-type="flex-column" style="flex-basis: 50%"></div>
              </div>`,
            },
            {
              label: "3 Columns",
              media: Col3,
              content: `
              <style>
                @media (max-width:992px) {
                  .gjs-plg-flex-row {
                    flex-direction: column;
                  }
                }
              </style>
              <div data-gjs-type="flex-row">
                <div data-gjs-type="flex-column" style="flex-basis: 33%"></div>
                <div data-gjs-type="flex-column" style="flex-basis: 33%"></div>
                <div data-gjs-type="flex-column" style="flex-basis: 33%"></div>
              </div>`,
            },
            {
              label: "2 Rows",
              media: Row2,
              content: `
              <div data-gjs-type="flex-row" style="flex-direction: column">
                <div data-gjs-type="flex-column" style="flex-basis: 50%"></div>
                <div data-gjs-type="flex-column" style="flex-basis: 50%"></div>
              </div>`,
            },
            {
              label: "3 Rows",
              media: Row3,
              content: `
              <div data-gjs-type="flex-row" style="flex-direction: column">
                <div data-gjs-type="flex-column" style="flex-basis: 33%"></div>
                <div data-gjs-type="flex-column" style="flex-basis: 33%"></div>
                <div data-gjs-type="flex-column" style="flex-basis: 33%"></div>
              </div>`,
            },
          ],
        },
        assets: {
          storageType: "self",
          onUpload: async ({ files }) => {
            const body = new FormData();
            for (const file of files) {
              body.append("files", file);
              body.append("type", "pages");
              body.append("folder", folder);
            }
            const response = await fetch(`${env.HOST}/api/uploads`, {
              method: "POST",
              body,
            });
            const result = await response.json();
            return result.files;
          },
          onDelete: async ({ assets }) => {
            const body = JSON.stringify(assets);
            await fetch("ASSETS_DELETE_URL", { method: "DELETE", body });
          },
        },
        storage: {
          type: "self",
          onSave: async ({ project, editor }) => {
            const bodyHtml = editor.getHtml();

            const rawCss = editor.getCss();
            const filteredCss = rawCss
              ?.replace(/\*\s*\{[^}]*\}\s*/g, "") // Loại bỏ * { ... }
              ?.replace(/:root\s*\{[^}]*\}\s*/g, "") // Loại bỏ :root { ... }
              ?.replace(/body\s*\{[^}]*\}\s*/g, "") // Loại bỏ body { ... }
              ?.replace(/nav\s*\{[^}]*\}\s*/g, ""); // Loại bỏ body { ... }

            const css = filteredCss?.trim();
            const js = editor.getJs();

            const state = editor.runCommand(StudioCommands.getPageSettings);
            if (state?.page) {
              form.setValue("seo", state?.page?.settings);
            }

            const doc = new DOMParser().parseFromString(bodyHtml, "text/html");
            // const scripts = doc.querySelectorAll("script");
            // scripts.forEach((script) => script.remove());
            const html = doc.body.innerHTML;

            form.setValue("edit", project || {});

            if (type === types.page) {
              form.setValue("content", { html, css, js });

              editor.runCommand("studio:layoutToggle", {
                id: "studio-save",
                header: false,
                placer: { type: "dialog", title: "Lưu trang", size: "m" },
                layout: {
                  type: "custom",
                  component: ({ editor }: { editor: Editor }) => (
                    <>
                      <div className='space-y-4'>
                        <Form {...form}>
                          <form>
                            <div className='space-y-4'>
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

                              <div className='flex justify-end gap-2'>
                                <Button
                                  type='button'
                                  variant='ghost'
                                  onClick={() => {
                                    form.handleSubmit((values) => onSubmit(values, "DRAFT"))();
                                    toast.loading(
                                      <>
                                        Đang lưu trang <Span>nháp</Span>...
                                      </>,
                                      { id: "updatePage" }
                                    );

                                    editor.runCommand("studio:layoutRemove", {
                                      id: "studio-save",
                                    });
                                  }}
                                >
                                  Lưu bản nháp
                                </Button>
                                <Button
                                  type='button'
                                  onClick={() => {
                                    form.handleSubmit((values) => onSubmit(values, "PUBLISHED"))();
                                    toast.loading(
                                      <>
                                        Đang lưu trang & <Span>xuất bản</Span>...
                                      </>,
                                      { id: "updatePage" }
                                    );

                                    editor.runCommand("studio:layoutRemove", {
                                      id: "studio-save",
                                    });
                                  }}
                                >
                                  Xuất bản
                                </Button>
                              </div>
                            </div>
                          </form>
                        </Form>
                      </div>
                    </>
                  ),
                },
              });
            }

            if (type === types.layout) {
              toast.loading("Đang lưu trang...", { id: "updatePage" });

              const parser = new DOMParser();
              const doc = parser.parseFromString(html, "text/html");
              const headerElement = doc.querySelector("#Header");
              const footerElement = doc.querySelector("#Footer");

              let header = "";
              let footer = "";

              if (headerElement) {
                header = `<div class="${headerElement.className}">${headerElement.innerHTML}</div>`;
              }

              if (footerElement) {
                footer = `<div id="Footer">${footerElement.innerHTML}</div>`;
              }

              form.setValue("content", { header, footer, css, js });
              form.handleSubmit((values) => onSubmit(values, "PUBLISHED"))();
            }

            if (type === types.course) {
              form.setValue("content", { html, css, js });
              form.handleSubmit((values) => onSubmit(values, "PUBLISHED"))();
            }
          },
          onLoad: async () => {
            if (!data) {
              return {
                project: {
                  pages: [{ name }],
                },
              };
            }
            return {
              project: {
                ...data,
                pages: data.pages.map((page: any, index: any) =>
                  index === 0 ? { ...page, name: type === "layout" ? "Layout Global" : name } : page
                ),
              },
            };
          },
        },
        gjsOptions: {
          storageManager: {
            autosave: false,
          },
          selectorManager: {
            states: [{ name: "hover" }, { name: "active" }, { name: "nth-of-type(2n)" }],
          },
          canvas: {
            scripts: ["https://unpkg.com/@tailwindcss/browser@4"],
          },
        },
        dataSources: {
          blocks: true,
          globalData: {
            products: [
              { name: "Laptop Pro X15", price: 1200.0 },
              { name: "Wireless Mouse M2", price: 25.99 },
            ],
          },
        },
        project: {
          type: "web",
          default: {
            custom: {
              // globalPageSettings: {
              //   title: name,
              // },
            },
          },
        },
        templates: {
          onLoad: async () => [
            {
              id: "template1",
              name: "Template 1",
              data: {
                pages: [
                  {
                    name: "Home",
                    component:
                      '<h1 class="title">Template 1</h1><style>.title { color: red; font-size: 10rem; text-align: center }</style>',
                  },
                ],
              },
            },
            {
              id: "template2",
              name: "Template 2",
              data: {
                pages: [
                  {
                    component:
                      '<h1 class="title">Template 2</h1><style>.title { color: blue; font-size: 10rem; text-align: center }</style>',
                  },
                ],
              },
            },
            {
              id: "template3",
              name: "Template 3",
              data: {
                pages: [
                  {
                    component:
                      '<h1 class="title">Template 3</h1><style>.title { color: green; font-size: 10rem; text-align: center }</style>',
                  },
                ],
              },
            },
            {
              id: "template4",
              name: "Template 4",
              data: {
                pages: [
                  {
                    component:
                      '<h1 class="title">Template 4</h1><style>.title { color: violet; font-size: 10rem; text-align: center }</style>',
                  },
                ],
              },
            },
          ],
        },
        pages: false,
      }}
    />
  );
}
