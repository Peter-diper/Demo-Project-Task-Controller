import { forwardRef } from "react";

export default forwardRef(function Input({ children, ...props }, ref) {
  return (
    <p className="flex flex-col">
      <label className="font-bold text-zinc-400">{children}</label>
      <input {...props} ref={ref} className="btn" />
    </p>
  );
});
