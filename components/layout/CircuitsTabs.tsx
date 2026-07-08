import React from "react";
import { notFound } from "next/navigation";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

type CircuitPageProps = {
  params: Promise<{
    id: string;
  }>;
};

function CircuitsTabs() {
  return (
    <>
      <Tabs defaultValue="account" className="w-full">
        <TabsList className="w-full py-3 gap-4">
          <TabsTrigger value="aperçu" className="py-4">
            Aperçu
          </TabsTrigger>
          <TabsTrigger value="itinerary" className="py-4">
            Itineraire
          </TabsTrigger>
          <TabsTrigger value="inclusions" className="py-4">
            Inclus/Exclus
          </TabsTrigger>
          <TabsTrigger value="map" className="py-4">
            Map
          </TabsTrigger>
        </TabsList>
        <TabsContent value="aperçu">
          Make changes to your account here.
        </TabsContent>
        <TabsContent value="itinerary">Change your itinerary here.</TabsContent>
        <TabsContent value="inclusions">
          Change your inclusions here.
        </TabsContent>
        <TabsContent value="map">Change your map here.</TabsContent>
      </Tabs>
    </>
  );
}

export default CircuitsTabs;
