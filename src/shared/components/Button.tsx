import { forwardRef } from "react";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
	variant?: "primary" | "secondary";
	size?: "sm" | "md" | "lg";
	iconOnly?: boolean;
}

const variantClasses: Record<NonNullable<ButtonProps["variant"]>, string> = {
	primary: "bg-(--color-accent) text-(--color-accent-foreground)",
	secondary: "bg-(--color-surface) border border-(--color-border) text-(--color-text-primary)",
};

const sizeClasses: Record<NonNullable<ButtonProps["size"]>, string> = {
	sm: "min-h-[32px] px-(--space-2) text-xs",
	md: "min-h-[36px] px-(--space-3) text-sm",
	lg: "min-h-[44px] px-(--space-4) text-base",
};

const iconOnlySizeClasses: Record<NonNullable<ButtonProps["size"]>, string> = {
	sm: "min-h-[32px] text-xs",
	md: "min-h-[36px] text-sm",
	lg: "min-h-[44px] text-base",
};

const baseClasses = [
	"inline-flex items-center justify-center",
	"rounded-(--radius-md)",
	"transition-colors cursor-pointer",
	"focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-(--color-accent-subtle)",
].join(" ");

const iconOnlyClasses = "aspect-square min-w-[44px] min-h-[44px]";

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
	{ variant = "primary", size = "md", iconOnly = false, className = "", type = "button", ...props },
	ref,
) {
	return (
		<button
			ref={ref}
			type={type}
			className={[
				baseClasses,
				variantClasses[variant],
				iconOnly ? iconOnlyClasses : sizeClasses[size],
				iconOnly ? iconOnlySizeClasses[size] : "",
				className,
			]
				.filter(Boolean)
				.join(" ")}
			{...props}
		/>
	);
});

type SpecializedButtonProps = Omit<ButtonProps, "variant" | "iconOnly">;

export const PrimaryButton = forwardRef<HTMLButtonElement, SpecializedButtonProps>(
	function PrimaryButton(props, ref) {
		return <Button ref={ref} variant="primary" {...props} />;
	},
);

export const SecondaryButton = forwardRef<HTMLButtonElement, SpecializedButtonProps>(
	function SecondaryButton(props, ref) {
		return <Button ref={ref} variant="secondary" {...props} />;
	},
);

type IconButtonProps = Omit<ButtonProps, "iconOnly">;

export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(
	function IconButton(props, ref) {
		return <Button ref={ref} iconOnly {...props} />;
	},
);
