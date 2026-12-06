"use client";

import { useEffect, useState } from "react";
import { calculateAge, formatAge, type Age } from "@/lib/age";

type LiveAgeProps = {
  className?: string;
};

export function LiveAge({ className = "" }: LiveAgeProps) {
  const [age, setAge] = useState<Age | null>(null);

  useEffect(() => {
    function updateAge() {
      setAge(calculateAge());
    }

    updateAge();
    const interval = window.setInterval(updateAge, 1000);

    return () => window.clearInterval(interval);
  }, []);

  return (
    <p className={className} aria-live="off">
      <span className="sr-only">Age: </span>
      <span className="tabular-nums">
        {age ? formatAge(age) : "— years, — months, — days"}
      </span>
    </p>
  );
}
