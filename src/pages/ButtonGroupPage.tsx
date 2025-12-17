"use client";

import { useState } from "react";
import {
  Link as LinkIcon,
  Check,
  Copy,
  User,
  Bell,
  Settings,
  Zap,
  Calendar,
  Layout,
  BarChart3,
  Mail,
  Archive,
  Trash2,
  ChevronDown,
} from "lucide-react";
import { Button } from "../components/ui/Button";
import { ButtonGroup } from "../components/ui/ButtonGroup";

// NOTE: RAW_GROUP_CODE is the conceptual code for the ButtonGroup component.
const RAW_GROUP_CODE = `"use client";

import React, { createContext } from "react";
// ... (imports)

// 1. Context definition (includes groupBorderColor)
export const ButtonGroupContext = createContext(...);

// 2. ButtonGroup Component
export const ButtonGroup: React.FC<ButtonGroupProps> = ({
  children,
  direction = "horizontal",
  radius = "md",
  color,
  // ...
}) => {
  const childrenArray = React.Children.toArray(children);

  return (
    <div className={cn("flex", direction === "vertical" ? "flex-col" : "flex-row")}>
      {childrenArray.map((child, index) => {
        // Determine position (first, middle, last)
        // ...
        
        const contextValue = {
          isGrouped: true,
          groupDirection: direction,
          groupRadius: radius,
          groupColor: color,
          // ...
        };

        // Pass context to the child button
        return (
          <ButtonGroupContext.Provider key={index} value={contextValue}>
            {child}
          </ButtonGroupContext.Provider>
        );
      })}
    </div>
  );
};
`;

export default function ButtonGroupDemoPage() {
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

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-50 font-sans selection:bg-indigo-100 dark:selection:bg-indigo-900/50">
      <header className="border-b border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-blue-600 p-1.5 rounded-lg shadow-md rotate-3 transition-transform hover:rotate-0">
              <LinkIcon className="text-white w-5 h-5" fill="currentColor" />
            </div>
            <h1 className="text-xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-sky-600 dark:from-blue-400 dark:to-sky-400">
              FlexTail ButtonGroup
            </h1>
          </div>
          <div className="flex gap-1 bg-slate-100 dark:bg-slate-800 p-1 rounded-lg shadow-inner">
            <Button
              onClick={() => setActiveTab("preview")}
              variant={activeTab === "preview" ? "binary" : "ghost"}
              className="transform-none transition-colors"
              size="sm"
            >
              Preview
            </Button>
            <Button
              onClick={() => setActiveTab("code")}
              variant={activeTab === "code" ? "binary" : "ghost"}
              className="transform-none transition-colors"
              size="sm"
            >
              Code
            </Button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {activeTab === "preview" ? (
          <div className="space-y-24 animate-in fade-in slide-in-from-bottom-4 duration-700">
            {/* --- Hero Section --- */}
            <section className="text-center space-y-8 py-10">
              <h2 className="text-4xl md:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                Modular{" "}
                <span className="text-blue-600 dark:text-blue-400">
                  Grouping
                </span>{" "}
                Logic
              </h2>
              <p className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed">
                Seamless border management, dynamic sizing, and OKLCH color
                palettes via <strong>React Context</strong>.
              </p>
              <div className="flex flex-wrap justify-center gap-6 pt-6">
                <ButtonGroup
                  radius="full"
                  color="indigo"
                  size="lg"
                  className="shadow-2xl shadow-indigo-500/20"
                >
                  <Button active icon={<BarChart3 />}>
                    Analytics
                  </Button>
                  <Button variant="secondary" icon={<User />}>
                    Customers
                  </Button>
                  <Button variant="secondary" icon={<Settings />}>
                    Settings
                  </Button>
                </ButtonGroup>
              </div>
            </section>

            <hr className="border-slate-200 dark:border-slate-800" />

            {/* --- Sizes Showcase --- */}
            <section className="space-y-8">
              <div className="text-center max-w-3xl mx-auto">
                <h3 className="text-3xl font-bold mb-4">Responsive Sizing</h3>
                <p className="text-slate-500">
                  From <code>xxs</code> for dense UIs to <code>2xl</code> for
                  marketing headers.
                </p>
              </div>
              <div className="flex flex-col items-center gap-6 p-10 bg-white dark:bg-slate-900/50 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-x-auto">
                <ButtonGroup size="xxs" variant="outline" color="slate">
                  <Button>XXS</Button>
                  <Button>Mini</Button>
                  <Button>Tiny</Button>
                </ButtonGroup>
                <ButtonGroup size="xs" variant="outline" color="slate">
                  <Button>XS</Button>
                  <Button>Extra</Button>
                  <Button>Small</Button>
                </ButtonGroup>
                <ButtonGroup size="sm" variant="outline" color="slate">
                  <Button>SM</Button>
                  <Button>Small</Button>
                  <Button>Standard</Button>
                </ButtonGroup>
                <ButtonGroup size="md" variant="outline" color="slate">
                  <Button>MD</Button>
                  <Button>Medium</Button>
                  <Button>Default</Button>
                </ButtonGroup>
                <ButtonGroup size="lg" variant="outline" color="slate">
                  <Button>LG</Button>
                  <Button>Large</Button>
                  <Button>Action</Button>
                </ButtonGroup>
                <ButtonGroup size="xl" variant="outline" color="slate">
                  <Button>XL</Button>
                  <Button>Extra</Button>
                  <Button>Large</Button>
                </ButtonGroup>
                <ButtonGroup size="2xl" variant="outline" color="slate">
                  <Button>2XL</Button>
                  <Button>Mega</Button>
                  <Button>Button</Button>
                </ButtonGroup>
              </div>
            </section>

            {/* --- Variants & Colors --- */}
            <section className="space-y-8">
              <div className="text-center max-w-3xl mx-auto">
                <h3 className="text-3xl font-bold mb-4">Variants & Colors</h3>
                <p className="text-slate-500">
                  Full OKLCH palette support with Glass, Soft, and Binary
                  styles.
                </p>
              </div>
              <div className="grid md:grid-cols-2 gap-8">
                {/* Soft Variant */}
                <div className="p-8 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 flex flex-col items-center gap-4">
                  <span className="text-sm font-semibold text-slate-400 uppercase tracking-wider">
                    Soft & Rounded
                  </span>
                  <ButtonGroup radius="xl" variant="soft" color="rose">
                    <Button>Like</Button>
                    <Button>Comment</Button>
                    <Button>Share</Button>
                  </ButtonGroup>
                  <ButtonGroup radius="xl" variant="soft" color="teal">
                    <Button>Save</Button>
                    <Button>Edit</Button>
                  </ButtonGroup>
                </div>

                {/* Glass Variant */}
                <div className="p-8 rounded-2xl flex flex-col items-center gap-4">
                  <span className="text-sm font-semibold text-white/80 uppercase tracking-wider">
                    Glass Effect
                  </span>
                  <ButtonGroup
                    radius="full"
                    variant="glass"
                    className="backdrop-blur-xl"
                  >
                    <Button className="text-white border-white/20 hover:bg-white/20">
                      Glass
                    </Button>
                    <Button className="text-white border-white/20 hover:bg-white/20">
                      Blur
                    </Button>
                    <Button className="text-white border-white/20 hover:bg-white/20">
                      Effect
                    </Button>
                  </ButtonGroup>
                </div>

                {/* Binary */}
                <div className="p-8 bg-slate-100 dark:bg-slate-950 rounded-2xl border border-slate-200 dark:border-slate-800 flex flex-col items-center gap-4">
                  <span className="text-sm font-semibold text-slate-400 uppercase tracking-wider">
                    Binary (Black/White)
                  </span>
                  <ButtonGroup variant="binary" radius="none">
                    <Button>Yes</Button>
                    <Button active>No</Button>
                    <Button>Maybe</Button>
                  </ButtonGroup>
                </div>

                {/* Mixed Colors */}
                <div className="p-8 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 flex flex-col items-center gap-4">
                  <span className="text-sm font-semibold text-slate-400 uppercase tracking-wider">
                    Color Mixing
                  </span>
                  <ButtonGroup radius="md" variant="outline">
                    <Button color="orange">Warning</Button>
                    <Button color="red">Danger</Button>
                    <Button color="green">Success</Button>
                  </ButtonGroup>
                </div>
              </div>
            </section>

            {/* --- Horizontal & Vertical Groups --- */}
            <section className="space-y-8">
              <div className="mb-8 flex items-center gap-3">
                <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
                  <Layout className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold">
                    Direction & Composition
                  </h3>
                  <p className="text-slate-500 dark:text-slate-400">
                    Switch between horizontal and vertical layouts with a single
                    prop.
                  </p>
                </div>
              </div>
              <div className="p-8 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50 grid md:grid-cols-2 gap-12 place-items-center shadow-sm">
                {/* Horizontal */}
                <div className="flex flex-col items-center gap-6">
                  <h4 className="font-medium text-slate-600 dark:text-slate-400 text-center">
                    Horizontal Toolbar
                  </h4>
                  <ButtonGroup
                    radius="md"
                    color="blue"
                    variant="secondary"
                    className="shadow-sm"
                  >
                    <Button icon={<ChevronDown className="rotate-90" />} />
                    <Button icon={<ChevronDown className="-rotate-90" />} />
                    <Button className="w-32">http://localhost:3000</Button>
                    <Button icon={<Zap />} />
                  </ButtonGroup>
                </div>

                {/* Vertical */}
                <div className="flex flex-col items-center gap-6">
                  <h4 className="font-medium text-slate-600 dark:text-slate-400 text-center">
                    Vertical Menu
                  </h4>
                  <ButtonGroup
                    direction="vertical"
                    radius="lg"
                    color="zinc"
                    variant="ghost"
                    className="w-48 bg-white dark:bg-slate-800 shadow-xl border-slate-100 dark:border-slate-700"
                  >
                    <Button
                      className="justify-start px-4"
                      icon={<User className="w-4 h-4" />}
                    >
                      Profile
                    </Button>
                    <Button
                      className="justify-start px-4"
                      icon={<Mail className="w-4 h-4" />}
                    >
                      Messages
                    </Button>
                    <Button
                      className="justify-start px-4"
                      icon={<Archive className="w-4 h-4" />}
                    >
                      Archive
                    </Button>
                    <Button
                      className="justify-start px-4 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20"
                      icon={<Trash2 className="w-4 h-4" />}
                    >
                      Delete
                    </Button>
                  </ButtonGroup>
                </div>
              </div>
            </section>

            {/* --- States --- */}
            <section className="space-y-8">
              <div className="mb-8 flex items-center gap-3">
                <div className="p-2 bg-orange-100 dark:bg-orange-900/30 rounded-lg">
                  <Zap className="w-6 h-6 text-orange-600 dark:text-orange-400" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold">Interactive States</h3>
                  <p className="text-slate-500 dark:text-slate-400">
                    Loading, Disabled, and Active states are handled
                    automatically with the new OKLCH palette.
                  </p>
                </div>
              </div>
              <div className="p-10 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50 flex flex-wrap gap-8 justify-center items-center shadow-sm">
                <div className="space-y-2 text-center">
                  <p className="text-xs font-semibold text-slate-400 uppercase">
                    Loading
                  </p>
                  <ButtonGroup>
                    <Button isLoading>Saving</Button>
                    <Button>Cancel</Button>
                  </ButtonGroup>
                </div>
                <div className="space-y-2 text-center">
                  <p className="text-xs font-semibold text-slate-400 uppercase">
                    Disabled Group
                  </p>
                  <ButtonGroup>
                    <Button disabled>Prev</Button>
                    <Button disabled>Next</Button>
                  </ButtonGroup>
                </div>
                <div className="space-y-2 text-center">
                  <p className="text-xs font-semibold text-slate-400 uppercase">
                    Mixed State
                  </p>
                  <ButtonGroup variant="outline" color="violet">
                    <Button>Active</Button>
                    <Button disabled>Offline</Button>
                    <Button isLoading>Sync</Button>
                  </ButtonGroup>
                </div>
              </div>
            </section>
          </div>
        ) : (
          <div className="space-y-12 animate-in fade-in duration-500">
            <section className="max-w-4xl mx-auto">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-2xl font-bold">
                  ButtonGroup Component Code
                </h3>
              </div>
              <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 overflow-hidden shadow-xl">
                <div className="bg-slate-100 dark:bg-slate-900 px-4 py-3 border-b border-slate-200 dark:border-slate-800 flex justify-between items-center">
                  <span className="text-sm font-mono text-slate-500 dark:text-slate-400">
                    components/ButtonGroup.tsx
                  </span>
                  <Button
                    onClick={() => handleCopy(RAW_GROUP_CODE)}
                    variant="ghost"
                    className="h-8 text-xs transform-none"
                    icon={
                      copied ? (
                        <Check className="w-3 h-3" />
                      ) : (
                        <Copy className="w-3 h-3" />
                      )
                    }
                  >
                    {copied ? "Copied" : "Copy Code"}
                  </Button>
                </div>
                <pre className="p-6 overflow-x-auto text-sm font-mono leading-relaxed text-slate-800 dark:text-slate-300 bg-slate-50 dark:bg-[#0B1120]">
                  {RAW_GROUP_CODE}
                </pre>
              </div>
            </section>
          </div>
        )}
      </main>
    </div>
  );
}
