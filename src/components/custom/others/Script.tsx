"use client";

import { useEffect } from "react";

const Script = ({ script }: { script: string }) => {
  useEffect(() => {
    const scriptElement = document.createElement("script");
    scriptElement.innerHTML = script;
    document.body.appendChild(scriptElement);
    return () => {
      document.body.removeChild(scriptElement);
    };
  }, [script]);

  return null;
};

export default Script;
