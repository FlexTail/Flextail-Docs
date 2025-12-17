"use client";

import React, {
  forwardRef,
  useMemo,
  memo,
  useContext,
  isValidElement,
  type ReactNode,
  type ElementType,
  type ButtonHTMLAttributes,
  type AnchorHTMLAttributes,
  type Ref,
  type ReactElement,
} from "react";
import { Check, X, AlertTriangle, ArrowRight, Loader2 } from "lucide-react";
import {
  type TailwindColor,
  type ButtonVariant,
  type RoundedKey,
  type SizeKey,
  ROUNDED_VALUES,
  BUTTON_SIZES,
  getButtonStyles,
  cn,
} from "../utils/FlexTail-config";
import { ButtonGroupContext } from "./ButtonGroup";

interface PresetConfig {
  children?: string;
  icon?: ReactElement;
  color?: TailwindColor;
  variant?: ButtonVariant;
  iconPosition?: "left" | "right" | "top" | "bottom";
  disabled?: boolean;
  isLoading?: boolean;
}

const PRESETS: Record<string, PresetConfig> = {
  submit: {
    children: "Submit",
    icon: <Check />,
    color: "emerald",
    variant: "primary",
  },
  cancel: { children: "Cancel", icon: <X />, color: "slate", variant: "ghost" },
  delete: {
    children: "Delete",
    icon: <AlertTriangle />,
    color: "rose",
    variant: "primary",
  },
  next: {
    children: "Next",
    icon: <ArrowRight />,
    iconPosition: "right",
    color: "blue",
    variant: "secondary",
  },
  loading: {
    children: "Processing...",
    isLoading: true,
    color: "indigo",
    variant: "secondary",
    disabled: true,
  },
};

export interface ButtonProps
  extends Omit<
    ButtonHTMLAttributes<HTMLButtonElement> &
      AnchorHTMLAttributes<HTMLAnchorElement>,
    "color" | "className" | "style" | "children"
  > {
  color?: TailwindColor | string;
  variant?: ButtonVariant;
  size?: SizeKey;
  radius?: RoundedKey;
  active?: boolean;
  href?: string;
  icon?: ReactNode | ElementType | string;
  iconPosition?: "left" | "right" | "top" | "bottom";
  iconSize?: string | number;
  fullWidth?: boolean;
  isLoading?: boolean;
  alt?: string;
  preset?: keyof typeof PRESETS;
  className?: string;
  children?: ReactNode;
  style?: React.CSSProperties;
  type?: "button" | "submit" | "reset";
}

export const Button = memo(
  forwardRef<HTMLButtonElement | HTMLAnchorElement, ButtonProps>(
    (
      {
        color = "indigo",
        variant = "primary",
        size = "md",
        disabled = false,
        isLoading = false,
        radius = "md",
        active = false,
        fullWidth = false,
        href,
        icon: IconProp,
        iconPosition = "left",
        iconSize,
        alt,
        preset,
        className,
        children,
        style,
        type: htmlType = "button",
        ...props
      },
      ref
    ) => {
      const context = useContext(ButtonGroupContext);
      const isGrouped = context.isGrouped;

      const presetConfig = preset ? PRESETS[preset] : undefined;

      let baseColor = presetConfig?.color || color;
      let baseVariant = presetConfig?.variant || variant;
      const isLoadingState = presetConfig?.isLoading || isLoading;

      if (isGrouped) {
        if (context.groupColor) baseColor = context.groupColor;
        if (context.groupVariant) baseVariant = context.groupVariant;
        if (context.groupSize) size = context.groupSize;
      }

      const activeConfig = {
        color: baseColor,
        variant: baseVariant,
        children: presetConfig?.children || children,
        icon: presetConfig?.icon || IconProp,
        iconPosition: presetConfig?.iconPosition || iconPosition,
      };

      const finalColor = activeConfig.color;
      const finalVariant = activeConfig.variant;
      const isActiveState = active;

      const finalChildren = activeConfig.children;
      const FinalIcon = isLoadingState ? (
        <Loader2 className="animate-spin" />
      ) : (
        activeConfig.icon
      );
      const finalIconPos = isLoadingState ? "left" : activeConfig.iconPosition;

      const isIconOnly = !!FinalIcon && !finalChildren;

      const { cssVariables, className: colorClasses } = useMemo(() => {
        return getButtonStyles(finalColor, finalVariant);
      }, [finalColor, finalVariant]);

      const computedClassName = useMemo(() => {
        const baseStyles =
          "inline-flex items-center justify-center font-medium transition-all duration-200 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-1 relative";

        const borderBase = "border";

        const sizeClasses =
          isIconOnly && size !== "icon"
            ? BUTTON_SIZES["icon"]
            : BUTTON_SIZES[size] || BUTTON_SIZES["md"];

        const finalSizeClasses =
          isIconOnly && size !== "icon"
            ? `${sizeClasses.split(" ").find((c) => c.startsWith("text-"))} p-${
                size === "xs" ? "1.5" : size === "sm" ? "2" : "2.5"
              }`
            : sizeClasses;

        const flexDirection =
          finalIconPos === "top"
            ? "flex-col"
            : finalIconPos === "bottom"
            ? "flex-col-reverse"
            : finalIconPos === "right"
            ? "flex-row-reverse"
            : "flex-row";

        const gapSize = size === "xs" || size === "sm" ? "gap-1.5" : "gap-2";

        const radiusClass = isGrouped
          ? "rounded-none"
          : ROUNDED_VALUES[radius] || `rounded-[${radius}]`;

        let groupClasses = "";
        if (isGrouped) {
          groupClasses =
            "border-none shadow-none z-0 hover:z-10 focus-visible:z-10 active:z-10";
        }

        return cn(
          baseStyles,
          borderBase,
          finalSizeClasses,
          radiusClass,
          fullWidth ? "w-full" : "",
          disabled || isLoadingState
            ? "bg-neutral-100 text-neutral-400 border-neutral-200 dark:bg-neutral-800 dark:text-neutral-600 dark:border-neutral-800 shadow-none pointer-events-none"
            : colorClasses,
          flexDirection,
          gapSize,
          groupClasses,
          isActiveState ? "z-20 ring-2 ring-offset-1 ring-transparent" : "",
          className
        );
      }, [
        size,
        radius,
        disabled,
        isLoadingState,
        colorClasses,
        finalIconPos,
        isActiveState,
        className,
        isGrouped,
        fullWidth,
        isIconOnly,
      ]);

      const mergedStyles = useMemo(
        () => ({ ...cssVariables, ...style }),
        [cssVariables, style]
      );

      const iconSizeStyle =
        typeof iconSize === "number"
          ? `${iconSize}px`
          : iconSize ||
            (size === "xs" || size === "sm" ? "0.875rem" : "1.125rem");

      const renderIcon = () => {
        if (!FinalIcon) return null;

        const commonStyles = {
          width: iconSizeStyle,
          height: iconSizeStyle,
        };

        if (isValidElement(FinalIcon)) {
          const element = FinalIcon as ReactElement<{
            className?: string;
            style?: React.CSSProperties;
          }>;
          return React.cloneElement(element, {
            style: { ...commonStyles, ...element.props.style },
            className: cn(element.props.className, "aria-hidden"),
          });
        }

        if (typeof FinalIcon === "function") {
          const IconComp = FinalIcon as ElementType;
          return <IconComp style={commonStyles} aria-hidden="true" />;
        }

        return (
          <img
            src={FinalIcon as string}
            alt=""
            style={{ ...commonStyles, objectFit: "contain" }}
            aria-hidden="true"
          />
        );
      };

      if (finalVariant === "link" && href && !disabled && !isLoadingState) {
        return (
          <a
            ref={ref as Ref<HTMLAnchorElement>}
            href={href}
            className={computedClassName}
            style={mergedStyles}
            aria-label={
              alt ||
              (typeof finalChildren === "string" ? finalChildren : "Link")
            }
            role="link"
            {...(props as AnchorHTMLAttributes<HTMLAnchorElement>)}
          >
            {renderIcon()}
            {finalChildren && <span>{finalChildren}</span>}
          </a>
        );
      }

      return (
        <button
          ref={ref as Ref<HTMLButtonElement>}
          type={htmlType}
          disabled={disabled || isLoadingState}
          className={computedClassName}
          style={mergedStyles}
          aria-label={
            typeof finalChildren === "string" ? finalChildren : "Button"
          }
          {...(props as ButtonHTMLAttributes<HTMLButtonElement>)}
        >
          {renderIcon()}
          {finalChildren && <span>{finalChildren}</span>}
        </button>
      );
    }
  )
);

Button.displayName = "Button";
