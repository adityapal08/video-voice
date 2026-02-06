"use client";
{
  /*"use client";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import { Loader2, Sparkle, Video } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { io, Socket } from "socket.io-client";

let socket: Socket;
export default function Home() {
  useEffect(() => {
    socket = io(process.env.NEXT_PUBLIC_SOCKET_URL!, {
      transports: ["websocket"],
    });
  });
  const [status, setStatus] = useState("idle");
  const [roomId, setRoomId] = useState("");

  const startChat = () => {
    socket.emit("start");
    setStatus("waiting");
  };

  useEffect(() => {
    socket.on("matched", ({ roomId }) => {
      console.log(roomId);
      setRoomId(roomId);
      setStatus("chating");
    });
    return () => {
      socket.off("matched");
    };
  });
  return (
    <>
      <Navbar />
      <main className="relative min-h-screen w-full bg-linear-to-br from-black via-zinc-900 to-black text-white overflow-hidden">
        <div className="absolute -top-32 -left-32 w-96 h-96 bg-purple-600/20 rounded-full blur-3xl"></div>
        <div className="absolute top-1/3 -left-32 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl"></div>
        <AnimatePresence>
          {status === "idle" && (
            <motion.div
              initial={{ y: -40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -40, opacity: 0 }}
              transition={{ duration: 0.8 }}
              className="relative z-10 flex flex-col items-center justify-center min-h-screen px-6 text-center"
            >
              <div className="mb-6 flex items-center justify-center w-16 h-16 rounded-2xl bg-white/10 backdrop-blur border border-white/10">
                <Sparkle />
              </div>
              <div className="text-4xl sm:text-5xl font-bold tracking-tight mb-3">
                Incognito
              </div>
              <p className="text-zinc-400 max-w-md mb-8 text-sm sm:text-base">
                Anonymous video converdations with strangers worldwide. No
                signup. No identity. Just pure connection.
              </p>
              <motion.button
                whileHover={{ scale: 1.09 }}
                whileTap={{ scale: 0.97 }}
                className="flex items-center gap-3 px-8 py-4 rounded-2xl bg-linear-to-r from-white to-zinc-200 text-black font-semibold text-lg shadow-lg"
                onClick={startChat}
              >
                <Video size={21} /> Start Anonymous Chat
              </motion.button>
            </motion.div>
          )}

          {status === "waiting" && (
            <motion.div
              animate={{ opacity: 1 }}
              initial={{ opacity: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.7 }}
              className="relative z-10 flex flex-col items-center justify-center min-h-screen gap-6"
            >
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, ease: "linear", duration: 1.1 }}
              >
                <Loader2 size={56} />
              </motion.div>
              <motion.p
                animate={{ opacity: [0.4, 1, 0.4] }}
                transition={{ repeat: Infinity, ease: "linear", duration: 1.1 }}
                className="text-lg sm:text-xl text-zinc-400"
              >
                Matching you with someone new...
              </motion.p>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
      <Footer />
    </>
  );
}
*/
}

import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import VideoRoom from "@/components/VideoRoom";
import { Globe, Loader2, Sparkle, Video } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { div } from "motion/react-client";
import { useEffect, useState } from "react";
import { io, Socket } from "socket.io-client";

let socket: Socket;

export default function Home() {
  const [status, setStatus] = useState<"idle" | "waiting" | "chatting">("idle");
  const [roomId, setRoomId] = useState("");

  // socket connect — ONLY ONCE
  useEffect(() => {
    socket = io(process.env.NEXT_PUBLIC_SOCKET_URL!); // no websocket force

    socket.on("connect", () => {
      console.log("connected:", socket.id);
    });

    socket.on("matched", ({ roomId }) => {
      console.log(" matched room:", roomId);
      setRoomId(roomId);
      setStatus("chatting");
    });
    socket.on("waiting", () => {
      setStatus("waiting");
    });

    socket.on("partner_left", () => {
      setStatus("waiting");
    });
    socket.on("connect_error", (err) => {
      console.log(" socket error:", err.message);
    });

    return () => {
      socket.disconnect();
      socket.off();
    };
  }, []);

  const startChat = () => {
    socket.emit("start");
    setStatus("waiting");
    socket.emit("waiting");
  };
  const next = () => {
    socket.emit("next");
    window.location.reload();
  };

  return (
    <>
      <Navbar show={status !== "chatting"} />
      <main className="relative min-h-screen w-full bg-linear-to-br from-black via-zinc-900 to-black text-white overflow-hidden">
        <AnimatePresence>
          {status === "idle" && (
            <motion.div
              initial={{ y: -40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -40, opacity: 0 }}
              transition={{ duration: 0.8 }}
              className="flex flex-col items-center justify-center min-h-screen text-center"
            >
              <div className="mb-6 w-16 h-16 flex items-center justify-center bg-white/10 rounded-2xl">
                <Sparkle />
              </div>
              <h1 className="text-5xl font-bold mb-3">Incognito</h1>
              <p className="text-zinc-400 mb-8 max-w-md">
                Anonymous conversations with strangers.
              </p>
              <motion.button
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.96 }}
                onClick={startChat}
                className="flex items-center gap-3 px-8 py-4 rounded-2xl bg-white text-black font-semibold"
              >
                <Video size={20} /> Start Anonymous Chat
              </motion.button>
            </motion.div>
          )}

          {status === "waiting" && (
            <motion.div
              className="flex flex-col items-center justify-center min-h-screen gap-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
              >
                <Loader2 size={56} />
              </motion.div>
              <p className="text-zinc-400 text-lg">
                Matching you with someone...
              </p>
            </motion.div>
          )}

          {status === "chatting" && roomId && (
            <motion.div
              initial={{ y: -40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -40, opacity: 0 }}
              transition={{ duration: 0.8 }}
              className="fixed items-center gap-2 text-zinc-400 text-sm"
            >
              <div className="flex items-center justify-between px:4 sm:px-6 py-4 bg-black/60 backdrop-blur border-b border-white/10">
                <div className="flex items-center gap-2 text-zinc-400 text-sm">
                  <Globe size={16} />
                  Ingonito | Connected
                </div>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex items-center gap-2 px-4 py-2 rounded-full bg-red-500 text-white font-medium"
                  onClick={next}
                >
                  Next
                </motion.button>
              </div>
              <div className="flex-1 relative">
                {" "}
                <VideoRoom roomId={roomId} />
              </div>{" "}
            </motion.div>
          )}
        </AnimatePresence>
      </main>
      <Footer />
    </>
  );
}
