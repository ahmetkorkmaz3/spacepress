"use client";
import { useState } from "react";
import { like } from "../server";

export function LikeButton({ postId, count: initial }: { postId: number; count: number }) {
  const [count, setCount] = useState(initial);
  const [busy, setBusy] = useState(false);
  const label = count === 1 ? "1 like" : `${count} likes`;
  return (
    <button disabled={busy} onClick={async () => {
      setBusy(true);
      const input = { postId };
      const pending = like(input);
      // A caller can reuse the object as soon as the action has been invoked.
      input.postId = 0;
      setCount(await pending);
      setBusy(false);
    }}>
      ♥ {label}
    </button>
  );
}
