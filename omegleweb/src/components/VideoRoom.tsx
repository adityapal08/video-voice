"use client";
{
  /*import React, { useEffect, useRef } from "react";

function VideoRoom({ roomId }: { roomId: string }) {
  const zpRef = useRef<any>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const start = async () => {
      const { ZegoUIKitPrebuilt } =
        await import("@zegocloud/zego-uikit-prebuilt");
      const userId = crypto.randomUUID();
      const kitToken = ZegoUIKitPrebuilt.generateKitTokenForTest(
        Number(process.env.NEXT_PUBLIC_ZEGO_APP_ID),
        process.env.NEXT_PUBLIC_ZEGO_SERVER_SECRET!,
        roomId,
        userId,
        "stranger",
      );
      const zp = ZegoUIKitPrebuilt.create(kitToken);
      zpRef.current = zp;
      zpRef.current.joinRoom({
        container: containerRef.current,

        scenario: {
          mode: ZegoUIKitPrebuilt.OneONoneCall,
        },
        showPreJoinView: false,
        showTextChat: true,
        maxUsers: 2,
      });
    };
    start();
    return () => {
      if (zpRef.current) {
        try {
          zpRef.current.leaveRoom();
          zpRef.current.destroy();
        } catch (error) {zpRef.current= null}
      }
    };
  }, [roomId]);
  }, []);
  return <div ref={containerRef}></div>;
}

export default VideoRoom;*/
}

import { useEffect, useRef } from "react";

export default function VideoRoom({ roomId }: { roomId: string }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const zpRef = useRef<any>(null);

  useEffect(() => {
    let isMounted = true;

    const init = async () => {
      if (!containerRef.current) return;

      const { ZegoUIKitPrebuilt } =
        await import("@zegocloud/zego-uikit-prebuilt");

      const appID = Number(process.env.NEXT_PUBLIC_ZEGO_APP_ID || 0);
      const serverSecret = process.env.NEXT_PUBLIC_ZEGO_SERVER_SECRET || "";

      if (!appID || !serverSecret) {
        console.log("Zego env missing");
        return;
      }

      const userId = crypto.randomUUID();

      const kitToken = ZegoUIKitPrebuilt.generateKitTokenForTest(
        appID,
        serverSecret,
        roomId,
        userId,
        "stranger",
      );

      const zp = ZegoUIKitPrebuilt.create(kitToken);

      if (!isMounted) return;

      zpRef.current = zp;

      zp.joinRoom({
        container: containerRef.current,
        scenario: {
          mode: ZegoUIKitPrebuilt.OneONoneCall,
        },
        showPreJoinView: false,
        showTextChat: true,
        maxUsers: 2,
      });
    };

    init();

    //  VERY IMPORTANT (StrictMode fix)

    return () => {
      isMounted = false;
      zpRef.current?.destroy();
    };
    return () => {
      if (zpRef.current) {
        try {
          zpRef.current.leaveRoom();
          zpRef.current.destroy();
        } catch (error) {
          zpRef.current = null;
        }
      }
    };
  }, [roomId]);

  return (
    <div
      ref={containerRef}
      className="w-full h-[80vh]"
      style={{
        width: "100%",
        height: "100vh",
      }}
    />
  );
}
