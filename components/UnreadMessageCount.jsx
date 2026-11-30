"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { useSession } from "next-auth/react";
import getUnreadMessageCount from "@/app/actions/getUnreadMessageCount";
import { useGlobalContext } from "@/GlobalContext";

const UnreadMessageCount = () => {
  const { data: session } = useSession();
  const { setUnreadCount } = useGlobalContext();
  const pathname = usePathname();

  useEffect(() => {
    if (!session) {
      setUnreadCount(0);
      return;
    }

    const loadCount = async () => {
      const result = await getUnreadMessageCount();
      setUnreadCount(result.count);
    };

    loadCount();
  }, [session, pathname, setUnreadCount]);

  return null;
};

export default UnreadMessageCount;
