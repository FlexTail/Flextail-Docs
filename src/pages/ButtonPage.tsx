"use client";

import { useState } from "react";
import {
  Star,
  MoveRight,
  MoveLeft,
  Check,
  Copy,
  Zap,
  Layout,
  Palette,
  Monitor,
  Settings,
  User,
} from "lucide-react";

import { Button } from "../components/ui/Button";

const RAW_COMPONENT_CODE = `"use client";

import React, { useContext } from "react";
// ... imports and config imports
// ... (The full responsive Button component code goes here)

// Key changes:
// 1. Removed groupPosition, groupDirection props.
// 2. Uses ButtonGroupContext to determine size and radius overrides.
// 3. Includes internal responsive classes for sizing.

// ...
export const Button = React.forwardRef<
  HTMLButtonElement | HTMLAnchorElement,
  ButtonProps
>(
  (
    {
      // ... (props)
      className,
      children,
      // ...
    },
    ref
  ) => {
    const groupContext = useContext(ButtonGroupContext);

    // ... logic for responsiveSizeClasses, radiusClass, groupSpacing
    
    const computedClassName = cn(
      baseStyles,
      responsiveSizeClasses, 
      radiusClass,
      // ... other classes
      className
    );
    // ... returns button or anchor
  }
);
// ...
`;

export default function ButtonDemoPage() {
  const [activeTab, setActiveTab] = useState("preview");
  const [copied, setCopied] = useState(false);

  const handleCopy = (text: string) => {
    const textArea = document.createElement("textarea");
    textArea.value = text;
    document.body.appendChild(textArea);
    textArea.select();
    try {
      document.execCommand("copy");
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy text: ", err);
    }
    document.body.removeChild(textArea);
  };

  const variants = [
    "primary",
    "secondary",
    "tertiary",
    "outline",
    "ghost",
    "link",
    "grayscale",
    "binary",
  ] as const;

  const colors = [
    "slate",
    "gray",
    "zinc",
    "neutral",
    "stone",
    "red",
    "orange",
    "amber",
    "yellow",
    "lime",
    "green",
    "emerald",
    "teal",
    "cyan",
    "sky",
    "blue",
    "indigo",
    "violet",
    "purple",
    "fuchsia",
    "pink",
    "rose",
  ] as const;

  const radii = ["none", "sm", "md", "lg", "full"] as const;

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-50 font-sans selection:bg-indigo-100 dark:selection:bg-indigo-900/50">
      <header className="border-b border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-indigo-600 p-1.5 rounded-lg shadow-md rotate-3 transition-transform hover:rotate-0">
              <Zap className="text-white w-5 h-5" fill="currentColor" />
            </div>
            <h1 className="text-xl font-bold tracking-tight bg-clip-text text-transparent bg-linear-to-r from-indigo-600 to-violet-600 dark:from-indigo-400 dark:to-violet-400">
              FlexTail Button
            </h1>
          </div>
          <div className="flex gap-1 bg-slate-100 dark:bg-slate-800 p-1 rounded-lg shadow-inner">
            <Button
              onClick={() => setActiveTab("preview")}
              variant={activeTab === "preview" ? "binary" : "ghost"}
              className="transform-none transition-colors"
            >
              Preview
            </Button>
            <Button
              onClick={() => setActiveTab("code")}
              variant={activeTab === "code" ? "binary" : "ghost"}
              className="transform-none transition-colors"
            >
              Docs & Code
            </Button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {activeTab === "preview" ? (
          <div className="space-y-20 animate-in fade-in slide-in-from-bottom-4 duration-700">
            {/* --- Hero Section --- */}
            <section className="text-center space-y-6 py-10">
              <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                The Ultimate{" "}
                <span className="text-indigo-600 dark:text-indigo-400">
                  React Button
                </span>
              </h2>
              <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
                Type-safe, accessible, and fully customizable with **internal
                responsiveness** built-in.
              </p>
              <div className="flex flex-wrap justify-center gap-4 pt-4">
                <Button
                  color="indigo"
                  icon={<Star />}
                  className="shadow-indigo-200 dark:shadow-none shadow-xl"
                  onClick={() => setActiveTab("code")}
                >
                  Get Started
                </Button>
              </div>
            </section>

            <hr className="border-slate-200 dark:border-slate-800" />

            {/* --- Variants Grid --- */}
            <section>
              <div className="mb-8 flex items-center gap-3">
                <div className="p-2 bg-indigo-100 dark:bg-indigo-900/30 rounded-lg">
                  <Layout className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold">Variants</h3>
                  <p className="text-slate-500 dark:text-slate-400">
                    8 distinct visual styles for any context.
                  </p>
                </div>
              </div>
              <div className="p-8 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50 grid grid-cols-2 md:grid-cols-4 gap-8 place-items-center shadow-sm">
                {variants.map((v) => (
                  <div
                    key={v}
                    className="flex flex-col items-center gap-3 w-full"
                  >
                    <Button
                      variant={v}
                      color="indigo"
                      className="w-full md:w-auto capitalize"
                    >
                      {v}
                    </Button>
                    <span className="text-xs font-mono text-slate-400">
                      {v}
                    </span>
                  </div>
                ))}
              </div>
            </section>

            <hr className="border-slate-200 dark:border-slate-800" />

            {/* --- Presets --- */}
            <section>
              <div className="mb-8 flex items-center gap-3">
                <div className="p-2 bg-rose-100 dark:bg-rose-900/30 rounded-lg">
                  <Settings className="w-6 h-6 text-rose-600 dark:text-rose-400" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold">Presets</h3>
                  <p className="text-slate-500 dark:text-slate-400">
                    Pre-configured buttons for common actions: **submit**,
                    **cancel**, **delete**, **next**, and **loading**.
                  </p>
                </div>
              </div>
              <div className="p-8 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50 flex flex-wrap gap-6 justify-center shadow-sm">
                <Button preset="submit" />
                <Button preset="cancel" />
                <Button preset="delete" />
                <Button preset="next" />
                <Button preset="loading" />
              </div>
            </section>

            <hr className="border-slate-200 dark:border-slate-800" />

            {/* --- Colors --- */}
            <section>
              <div className="mb-8 flex items-center gap-3">
                <div className="p-2 bg-emerald-100 dark:bg-emerald-900/30 rounded-lg">
                  <Palette className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold">Color Palette</h3>
                  <p className="text-slate-500 dark:text-slate-400">
                    Full Tailwind palette support + arbitrary hex values.
                  </p>
                </div>
              </div>
              <div className="space-y-6">
                <div className="p-8 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50 flex flex-wrap gap-3 shadow-sm">
                  {colors.map((c) => (
                    <Button key={c} color={c} className="capitalize">
                      {c}
                    </Button>
                  ))}
                </div>
                <div className="p-8 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50 flex flex-wrap items-center gap-6 shadow-sm">
                  <span className="text-sm font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Arbitrary Values
                  </span>
                  <Button color="#6366f1">#6366f1</Button>
                  <Button color="#ec4899" variant="outline">
                    #ec4899
                  </Button>
                  <Button color="#14b8a6" variant="ghost">
                    #14b8a6
                  </Button>
                  <Button color="#f59e0b" variant="secondary">
                    #f59e0b
                  </Button>
                </div>
              </div>
            </section>

            <hr className="border-slate-200 dark:border-slate-800" />

            {/* --- Internal Responsiveness & Radius --- */}
            <section>
              <div className="mb-8 flex items-center gap-3">
                <div className="p-2 bg-amber-100 dark:bg-amber-900/30 rounded-lg">
                  <Monitor className="w-6 h-6 text-amber-600 dark:text-amber-400" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold">
                    Internal Responsiveness & Radius
                  </h3>
                  <p className="text-slate-500 dark:text-slate-400">
                    The button scales automatically based on viewport size. **No
                    `size` prop is needed.**
                  </p>
                </div>
              </div>
              <div className="grid lg:grid-cols-2 gap-8">
                <div className="p-8 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50 flex flex-col gap-6 items-start shadow-sm">
                  <h4 className="font-semibold text-slate-900 dark:text-slate-200">
                    Responsive Scaling Showcase
                  </h4>
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    Resize your browser window to see the padding, font, and gap
                    adjust automatically.
                  </p>
                  <div className="flex flex-wrap items-center gap-4 border border-dashed p-4 rounded-lg w-full">
                    <Button color="violet" variant="primary" icon={<Check />}>
                      Internally Responsive
                    </Button>
                    <Button color="indigo" variant="outline" icon={<Zap />}>
                      Scales with Viewport
                    </Button>
                  </div>
                </div>
                <div className="p-8 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50 flex flex-col gap-6 items-start shadow-sm">
                  <h4 className="font-semibold text-slate-900 dark:text-slate-200">
                    Radius
                  </h4>
                  <div className="flex flex-wrap items-center gap-4">
                    {radii.map((r) => (
                      <Button
                        key={r}
                        radius={r}
                        color="pink"
                        variant="secondary"
                      >
                        {r === "none"
                          ? "Square"
                          : r === "full"
                          ? "Pill"
                          : `Radius ${r}`}
                      </Button>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            <hr className="border-slate-200 dark:border-slate-800" />

            {/* --- Iconography --- */}
            <section>
              <div className="mb-8 flex items-center gap-3">
                <div className="p-2 bg-cyan-100 dark:bg-cyan-900/30 rounded-lg">
                  <Star className="w-6 h-6 text-cyan-600 dark:text-cyan-400" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold">Iconography</h3>
                  <p className="text-slate-500 dark:text-slate-400">
                    Smart positioning (**left, right, top, bottom**) and sizing
                    for icons.
                  </p>
                </div>
              </div>
              <div className="p-8 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50 grid grid-cols-2 md:grid-cols-4 gap-6 shadow-sm">
                <div className="space-y-3 flex flex-col items-center">
                  <h4 className="text-sm font-medium text-slate-500">Left</h4>
                  <Button icon={<MoveLeft />} iconPosition="left">
                    Continue
                  </Button>
                </div>
                <div className="space-y-3 flex flex-col items-center">
                  <h4 className="text-sm font-medium text-slate-500">Right</h4>
                  <Button
                    icon={<MoveRight />}
                    iconPosition="right"
                    variant="outline"
                  >
                    Next Step
                  </Button>
                </div>
                <div className="space-y-3 flex flex-col items-center">
                  <h4 className="text-sm font-medium text-slate-500">Top</h4>
                  <Button icon={<Star />} iconPosition="top" variant="ghost">
                    Favorite
                  </Button>
                </div>
                <div className="space-y-3 flex flex-col items-center">
                  <h4 className="text-sm font-medium text-slate-500">Bottom</h4>
                  <Button
                    icon={<User />}
                    iconPosition="bottom"
                    variant="secondary"
                  >
                    Profile
                  </Button>
                </div>
              </div>
            </section>

            <hr className="border-slate-200 dark:border-slate-800" />

            {/* --- Advanced States --- */}
            <section>
              <div className="mb-8 flex items-center gap-3">
                <div className="p-2 bg-orange-100 dark:bg-orange-900/30 rounded-lg">
                  <Settings className="text-orange-600 dark:text-orange-400" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold">States & Links</h3>
                  <p className="text-slate-500 dark:text-slate-400">
                    Disabled states and Polymorphic behavior (&lt;button&gt; vs
                    &lt;a&gt; tag).
                  </p>
                </div>
              </div>
              <div className="p-8 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50 flex flex-wrap gap-6 justify-center shadow-sm">
                <Button disabled>Disabled Primary</Button>
                <Button disabled variant="outline">
                  Disabled Outline
                </Button>
                <Button href="#" variant="link">
                  I am an &lt;a&gt; tag
                </Button>
                <Button href="#" variant="link" disabled>
                  Disabled Link
                </Button>
              </div>
            </section>
          </div>
        ) : (
          <div className="space-y-12 animate-in fade-in duration-500">
            <section className="max-w-4xl mx-auto">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-2xl font-bold">Button Component Code</h3>
              </div>
              <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 overflow-hidden shadow-xl">
                <div className="bg-slate-100 dark:bg-slate-900 px-4 py-3 border-b border-slate-200 dark:border-slate-800 flex justify-between items-center">
                  <span className="text-sm font-mono text-slate-500 dark:text-slate-400">
                    components/Button.tsx
                  </span>
                  <Button
                    onClick={() => handleCopy(RAW_COMPONENT_CODE)}
                    variant="ghost"
                    className="h-8 text-xs transform-none"
                    icon={copied ? <Check /> : <Copy />}
                  >
                    {copied ? "Copied" : "Copy Code"}
                  </Button>
                </div>
                <pre className="p-6 overflow-x-auto text-sm font-mono leading-relaxed text-slate-800 dark:text-slate-300 bg-slate-50 dark:bg-[#0B1120]">
                  {RAW_COMPONENT_CODE}
                </pre>
              </div>
            </section>
          </div>
        )}
      </main>
    </div>
  );
}
