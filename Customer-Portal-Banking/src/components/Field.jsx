import { Label } from "@/components/ui/label";

export const Field = ({ label, name, children, required, colSpan, errors }) => (
  <div className={colSpan ? "md:col-span-2" : ""}>
    <Label className="text-xs font-semibold text-[#1a3c6e] uppercase tracking-wide mb-1 block">
      {label} {required && <span className="text-red-500">*</span>}
    </Label>
    {children}
    {errors[name] && (
      <p className="text-red-500 text-xs mt-1">{errors[name]}</p>
    )}
  </div>
);
