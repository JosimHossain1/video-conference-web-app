'use client';

import useUser from "@/hooks/useUser";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { v4 as uuidv4 } from 'uuid';

export default function Home() {
  const { name, setName } = useUser();
  const [roomId, setRoomId] = useState("");

  const router = useRouter()


  const joinMeeting = () => {
    router.push(`/room/${roomId}`)
  }


  const createMeeting = () => {
    router.push(`/room/${uuidv4()}`)
  }
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950 text-white">
      <div className="w-full max-w-md bg-gray-900/70 backdrop-blur-xl shadow-2xl rounded-2xl p-8 border border-gray-800">

        {/* Title */}
        <h1 className="text-3xl font-bold text-center mb-2">
          Video Meeting
        </h1>
        <p className="text-gray-400 text-center mb-6">
          Connect instantly with your team
        </p>

        {/* Name Input */}
        <div className="mb-4">
          <label className="text-sm text-gray-400">Your Name</label>
          <input
            type="text"
            placeholder="Enter your name"
            onChange={(e) => setName(e.target.value)}
            className="w-full mt-1 px-4 py-2 rounded-lg bg-gray-800 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Room ID Input */}
        <div className="mb-6">
          <label className="text-sm text-gray-400">Room ID</label>
          <input
            type="text"
            placeholder="Enter room ID"
            value={roomId}
            onChange={(e) => setRoomId(e.target.value)}
            disabled={!name}
            className="w-full mt-1 px-4 py-2 rounded-lg bg-gray-800 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Join Button */}
        <button
          onClick={joinMeeting}
          disabled={!name || !roomId}
          className="w-full bg-blue-600 hover:bg-blue-700 transition rounded-lg py-2 font-medium disabled:opacity-50"
        >
          Join Meeting
        </button>

        {/* Divider */}
        <div className="flex items-center my-5">
          <div className="flex-1 h-px bg-gray-700"></div>
          <span className="px-3 text-gray-500 text-sm">OR</span>
          <div className="flex-1 h-px bg-gray-700"></div>
        </div>

        {/* Create Button */}
        <button
          disabled={!name}
          onClick={createMeeting}
          className="w-full bg-green-600 hover:bg-green-700 transition rounded-lg py-2 font-medium disabled:opacity-50"
        >
          Create New Meeting
        </button>
      </div>
    </div>
  );
}
