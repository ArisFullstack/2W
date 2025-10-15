"use client";

import API from "@/common/configs/api";
import DialogUi from "@/components/custom/ui/DialogUi";
import { FetchDataOptions, TableDataResponse } from "@/components/custom/ui/table/TableUi";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { H5 } from "@/components/ui/typography";
import { useQuery } from "@tanstack/react-query";
import { Bell, Dot } from "lucide-react";
import { useTranslations } from "next-intl";
import { useCallback, useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { format } from "date-fns";

function NotificationListener() {
  const ws = useRef<WebSocket | null>(null);
  const reconnectTimeout = useRef<NodeJS.Timeout | null>(null);

  const connectWebSocket = useCallback(() => {
    if (ws.current) {
      ws.current.close();
    }

    ws.current = new WebSocket("ws://localhost:3001/ws");

    ws.current.onopen = () => {
      console.log("WebSocket connected");
      if (reconnectTimeout.current) {
        clearTimeout(reconnectTimeout.current);
        reconnectTimeout.current = null;
      }
    };

    ws.current.onmessage = (event: MessageEvent) => {
      try {
        const data: { type: string; message: string; timestamp: number } = JSON.parse(event.data);
        if (data.type === "notification") {
          toast(data.message, {
            description: new Date(data.timestamp).toLocaleTimeString(),
            duration: 5000,
          });
        }
      } catch (err) {
        console.error("Error parsing notification:", err);
      }
    };

    ws.current.onclose = () => {
      console.log("WebSocket disconnected, reconnecting in 3s...");
      reconnectTimeout.current = setTimeout(connectWebSocket, 3000);
    };

    ws.current.onerror = (error) => {
      console.error("WebSocket error:", error);
      ws.current?.close();
    };
  }, []);

  useEffect(() => {
    connectWebSocket();
    return () => {
      ws.current?.close();
      if (reconnectTimeout.current) clearTimeout(reconnectTimeout.current);
    };
  }, [connectWebSocket]);

  return null;
}

export default function NotifyOption() {
  const t = useTranslations("COMPONENTS.NOTIFICATIONS");
  const [viewedNotifications, setViewedNotifications] = useState<string[]>([]);

  // Load viewed notifications from localStorage on component mount
  useEffect(() => {
    const storedViewedNotifications = localStorage.getItem("viewedNotifications");
    if (storedViewedNotifications) {
      setViewedNotifications(JSON.parse(storedViewedNotifications));
    }
  }, []);

  const fetchData = async (options: FetchDataOptions): Promise<TableDataResponse<any>> => {
    const { data } = await API.get(
      `/notifications?pageIndex=${options.pageIndex}&pageSize=${
        options.pageSize
      }&search=${encodeURIComponent(options.search)}`
    );
    return data;
  };

  const { data, isLoading, error } = useQuery({
    queryKey: ["notifications"],
    queryFn: () =>
      fetchData({
        pageIndex: 0,
        pageSize: 20,
        search: "",
      }),
  });

  const [see, setSee] = useState({
    open: false,
    notify: "",
    notifyId: "",
  });

  // Mark notification as viewed
  const markAsViewed = (notificationId: string) => {
    if (!viewedNotifications.includes(notificationId)) {
      const updatedViewedNotifications = [...viewedNotifications, notificationId];
      setViewedNotifications(updatedViewedNotifications);
      localStorage.setItem("viewedNotifications", JSON.stringify(updatedViewedNotifications));
    }
  };

  const handleNotificationClick = (notification: any) => {
    markAsViewed(notification.id);
    setSee({
      open: true,
      notify: notification.message,
      notifyId: notification.id,
    });
  };

  // Check if data is available and has rows
  const notifications = data?.rows || [];

  // Count only unread notifications (not in viewedNotifications and not hidden)
  const unreadNotificationCount = notifications.filter(
    (notification) => !notification.hidden && !viewedNotifications.includes(notification.id)
  ).length;

  const formatNotificationTime = (dateString: Date) => {
    const date = new Date(dateString);
    return format(date, "HH:mm - dd/MM/yyyy");
  };

  // Check if notification is viewed
  const isNotificationViewed = (notificationId: string) => {
    return viewedNotifications.includes(notificationId);
  };

  return (
    <>
      <Popover>
        <PopoverTrigger asChild>
          <Button
            size='icon'
            variant='ghost'
            className='relative rounded-full'
            aria-label='Open notifications'
          >
            <Bell className='!size-5' strokeWidth={2} aria-hidden='true' />
            {unreadNotificationCount > 0 && <Badge variant={"notify"}>{unreadNotificationCount}</Badge>}
          </Button>
        </PopoverTrigger>
        <PopoverContent side='bottom' align='end' className='w-80 p-1'>
          <div className='flex items-center justify-between gap-4 p-2'>
            <H5>{t("_") || "Thông báo"}</H5>
          </div>
          <div
            role='separator'
            aria-orientation='horizontal'
            className='-mx-1 my-1 h-px bg-border'
          ></div>

          <div className='max-h-96 overflow-auto'>
            {isLoading && <p className='p-3 text-sm text-muted-foreground'>Đang tải thông báo...</p>}

            {error && <p className='p-3 text-sm text-red-500'>Lỗi khi tải thông báo</p>}

            {!isLoading && !error && notifications.length === 0 && (
              <p className='p-3 text-sm text-muted-foreground'>Không có thông báo nào</p>
            )}

            {notifications.map((notification) => (
              <div
                key={notification.id}
                className='rounded-md px-3 py-2 text-sm transition-colors hover:bg-accent'
              >
                <div className='relative flex items-start pe-3'>
                  <div className='flex-1 space-y-1'>
                    <button
                      className='text-left text-foreground/80 after:absolute after:inset-0 cursor-pointer'
                      onClick={() => handleNotificationClick(notification)}
                    >
                      <div className='font-medium text-foreground hover:underline'>
                        {notification.title}
                      </div>
                      <div>{notification.message}</div>
                    </button>
                    <div className='text-xs text-muted-foreground'>
                      {formatNotificationTime(notification.createdAt)}
                    </div>
                  </div>

                  {!notification.hidden && !isNotificationViewed(notification.id) && (
                    <div className='absolute end-0 self-center'>
                      <span className='sr-only'>Chưa đọc</span>
                      <Dot className='text-primary size-4' />
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </PopoverContent>
      </Popover>

      <DialogUi
        title={see.notify ? "Chi tiết thông báo" : ""}
        open={see.open}
        setOpen={(open) => setSee((prev) => ({ ...prev, open }))}
      >
        {see.notify}
      </DialogUi>

      <NotificationListener />
    </>
  );
}
