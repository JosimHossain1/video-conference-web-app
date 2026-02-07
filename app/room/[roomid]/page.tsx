'use client';
import * as React from 'react';
import { ZegoUIKitPrebuilt } from '@zegocloud/zego-uikit-prebuilt';
import { v4 as uuidv4 } from 'uuid';
import useUser from '@/hooks/useUser';
import { useParams } from 'next/navigation';
import { useRef } from 'react';


export default function App() {
  const { name } = useUser();
  const params = useParams<{ roomid: string }>()
  const roomID = params.roomid;

const containerRef = useRef<HTMLDivElement>(null);

React.useEffect(() => {
  if(!containerRef.current || !roomID) return;
    // generate Kit Token
    const appID = Number(process.env.NEXT_PUBLIC_APP_ID);
    const serverSecret = process.env.NEXT_PUBLIC_SERVER_SECRET!;


    const kitToken = ZegoUIKitPrebuilt.generateKitTokenForTest(
      appID,
      serverSecret,
      roomID, uuidv4(),
      name || 'Guest'
    );
    // Create instance object from Kit Token.
    const zp = ZegoUIKitPrebuilt.create(kitToken);

   zp.joinRoom({
      container: containerRef.current,
      sharedLinks: [
        {
          name: 'Meeting link',
          url:window.location.href
        },
      ],
      scenario: {
        mode: ZegoUIKitPrebuilt.VideoConference,
      },
    });

}, [roomID])


  return (
    <div
      className="myCallContainer"
      ref={containerRef}
      style={{ width: '100vw', height: '100vh' }}
    ></div>
  );
}