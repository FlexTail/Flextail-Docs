import { Button } from "@/components/ui/Button";
import ButtonPage from "@/pages/ButtonPage";
import CardPage from "@/pages/CardPage";
import AlertPage from "@/pages/AlertPage";
import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import ButtonGroupDemoPage from "@/pages/ButtonGroupPage";

export const Route = createFileRoute("/docs/")({
  component: RouteComponent,
});

const componentsList = [
  {
    id: "button",
    name: "Button",
    description: "Button Component",
    component: <ButtonPage />,
  },
  {
    id: "buttongroup",
    name: "ButtonGroup",
    description: "ButtonGroup Component",
    component: <ButtonGroupDemoPage />,
  },
  {
    id: "alert",
    name: "Alert",
    description: "Alert Component",
    component: <AlertPage />,
  },
  {
    id: "button1",
    name: "Button1",
    description: "Button Component",
    component: <ButtonPage />,
  },
  {
    id: "card1",
    name: "Card1",
    description: "Card Component",
    component: <CardPage />,
  },
  {
    id: "alert1",
    name: "Alert1",
    description: "Alert Component",
    component: <AlertPage />,
  },
  {
    id: "button2",
    name: "Button2",
    description: "Button Component",
    component: <ButtonPage />,
  },
  {
    id: "card2",
    name: "Card2",
    description: "Card Component",
    component: <CardPage />,
  },
  {
    id: "alert2",
    name: "Alert2",
    description: "Alert Component",
    component: <AlertPage />,
  },
];

function RouteComponent() {
  const [selectedComponentId, setSelectedComponentId] = useState(
    componentsList[0].id
  );
  const activeComponent = componentsList.find(
    (comp) => comp.id === selectedComponentId
  );

  return (
    <div className="flex bg-amber-300/80 p-2 m-2 h-screen">
      {" "}
      <aside className="hidden md:flex md:flex-1 md:flex-col bg-blue-500/80 p-2 m-2">
        <h2 className="text-xl font-bold mb-4">📚 Components</h2>
        <ul className="list-none flex flex-col space-y-1">
          {componentsList.map((comp) => (
            <li key={comp.id}>
              <Button
                variant={comp.id === selectedComponentId ? "primary" : "ghost"}
                onClick={() => setSelectedComponentId(comp.id)}
                className="w-full justify-start"
                color="fuchsia"
              >
                {comp.name}
              </Button>
            </li>
          ))}
        </ul>
      </aside>
      <main className="md:flex-5 lg:flex-6 bg-green-500/80 p-2 m-2 overflow-y-auto">
        <section className="flex flex-row overflow-auto md:hidden bg-pink-500/80 p-2 m-2 mb-4">
          {componentsList.map((comp) => (
            <div key={comp.id}>
              <Button
                variant={comp.id === selectedComponentId ? "primary" : "ghost"}
                onClick={() => setSelectedComponentId(comp.id)}
                className="w-full justify-start"
                color="fuchsia"
              >
                {comp.name}
              </Button>
            </div>
          ))}
        </section>

        <section className="bg-fuchsia-500/80 p-2 m-2">
          {activeComponent ? (
            activeComponent.component
          ) : (
            <p className="text-lg">
              Please select a component from the sidebar.
            </p>
          )}
        </section>
      </main>
    </div>
  );
}
