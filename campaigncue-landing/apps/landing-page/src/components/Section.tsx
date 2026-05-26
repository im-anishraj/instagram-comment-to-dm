import { cn } from "@campaigncue/ui/lib/cn";

export const Section = ({
  children,
  className,
  style,
  ...props
}: React.ComponentProps<"section">) => {
  return (
    <section
      {...props}
      className={cn(
        "flex flex-col px-4 py-20 md:py-32 gap-24 md:gap-44 items-center",
        className,
      )}
      style={style}
    >
      {children}
    </section>
  );
};
