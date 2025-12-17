"use client";

import React, { createContext } from "react";
import {
  type TailwindColor,
  type RoundedKey,
  type SizeKey,
  ROUNDED_VALUES,
  cn,
  type ButtonVariant,
  getButtonStyles,
} from "../utils/FlexTail-config";

export type GroupDirection = "vertical" | "horizontal";
export type GroupPosition = "first" | "middle" | "last" | "none";

export interface ButtonGroupContextType {
  isGrouped: boolean;
  groupDirection: GroupDirection;
  groupRadius: RoundedKey;
  groupPosition: GroupPosition;
  groupColor?: TailwindColor | string;
  groupVariant?: ButtonVariant;
  groupSize?: SizeKey;
}

const defaultContext: ButtonGroupContextType = {
  isGrouped: false,
  groupDirection: "horizontal",
  groupRadius: "full",
  groupPosition: "none",
};

export const ButtonGroupContext =
  createContext<ButtonGroupContextType>(defaultContext);

export interface ButtonGroupProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  direction?: GroupDirection;
  radius?: RoundedKey;
  size?: SizeKey;
  color?: TailwindColor | string;
  variant?: ButtonVariant;
  className?: string;
}

export const ButtonGroup: React.FC<ButtonGroupProps> = ({
  children,
  direction = "horizontal",
  radius = "lg",
  size,
  color = "slate",
  variant = "primary",
  className,
  ...props
}) => {
  const childrenArray = React.Children.toArray(children).filter(
    React.isValidElement
  );

  const { cssVariables } = getButtonStyles(color, variant);

  const borderColorVar =
    variant === "primary" || variant === "binary"
      ? cssVariables["--btn-bg" as keyof React.CSSProperties]
      : cssVariables["--btn-border" as keyof React.CSSProperties] ===
        "transparent"
      ? cssVariables["--btn-bg" as keyof React.CSSProperties]
      : cssVariables["--btn-border" as keyof React.CSSProperties];

  const borderColorVarDark =
    variant === "primary" || variant === "binary"
      ? cssVariables["--btn-bg-dark" as keyof React.CSSProperties]
      : cssVariables["--btn-border-dark" as keyof React.CSSProperties] ===
        "transparent"
      ? cssVariables["--btn-bg-dark" as keyof React.CSSProperties]
      : cssVariables["--btn-border-dark" as keyof React.CSSProperties];

  const radiusClass =
    radius && radius in ROUNDED_VALUES
      ? ROUNDED_VALUES[radius as keyof typeof ROUNDED_VALUES]
      : `rounded-[${radius}]`;

  const containerClasses = cn(
    "inline-flex border",
    "border-[var(--group-border)] dark:border-[var(--group-border-dark)]",
    radiusClass,
    "overflow-hidden",
    direction === "vertical" ? "flex-col" : "flex-row",
    className
  );

  const containerStyle = {
    "--group-border": borderColorVar,
    "--group-border-dark": borderColorVarDark,
  } as React.CSSProperties;

  return (
    <div
      className={containerClasses}
      style={containerStyle}
      role="group"
      {...props}
    >
      {childrenArray.map((child, index) => {
        let position: GroupPosition = "middle";
        if (childrenArray.length === 1) {
          position = "none";
        } else if (index === 0) {
          position = "first";
        } else if (index === childrenArray.length - 1) {
          position = "last";
        }

        const contextValue: ButtonGroupContextType = {
          isGrouped: true,
          groupDirection: direction,
          groupRadius: radius,
          groupPosition: position,
          groupColor: color,
          groupVariant: variant,
          groupSize: size,
        };

        return (
          <ButtonGroupContext.Provider key={index} value={contextValue}>
            {child}
          </ButtonGroupContext.Provider>
        );
      })}
    </div>
  );
};

ButtonGroup.displayName = "ButtonGroup";
